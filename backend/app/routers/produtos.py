from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db
from app.security import usuario_atual
from app.services.calculos import Custo, Custos, calcular_lucro

router = APIRouter(prefix="/produtos", tags=["produtos"])


def para_saida(p: models.Produto) -> dict:
    extras = {}
    for campo in ("imposto", "comissao", "taxa"):
        valor = getattr(p, campo)
        if valor:
            extras[campo] = Custo(valor, getattr(p, campo + "_tipo"))
    custos = Custos(custo=p.custo, frete=p.frete, embalagem=p.embalagem, **extras)
    r = calcular_lucro(custos, p.preco_venda)
    campos = schemas.ProdutoEntrada.model_validate(p, from_attributes=True).model_dump()
    return {**campos, "id": p.id, "custo_total": r.custo_total,
            "lucro": r.lucro, "margem": r.margem, "markup": r.markup}


def buscar(db: Session, produto_id: int, usuario: models.Usuario) -> models.Produto:
    p = db.get(models.Produto, produto_id)
    if not p or p.usuario_id != usuario.id:
        raise HTTPException(404, "Produto não encontrado")
    return p


@router.get("", response_model=list[schemas.ProdutoSaida])
def listar(db: Session = Depends(get_db), usuario=Depends(usuario_atual)):
    produtos = db.scalars(select(models.Produto).where(models.Produto.usuario_id == usuario.id)).all()
    return [para_saida(p) for p in produtos]


@router.post("", response_model=schemas.ProdutoSaida, status_code=201)
def criar(dados: schemas.ProdutoEntrada, db: Session = Depends(get_db), usuario=Depends(usuario_atual)):
    p = models.Produto(usuario_id=usuario.id, **dados.model_dump())
    db.add(p)
    db.commit()
    db.refresh(p)
    return para_saida(p)


@router.put("/{produto_id}", response_model=schemas.ProdutoSaida)
def atualizar(produto_id: int, dados: schemas.ProdutoEntrada,
              db: Session = Depends(get_db), usuario=Depends(usuario_atual)):
    p = buscar(db, produto_id, usuario)
    for campo, valor in dados.model_dump().items():
        setattr(p, campo, valor)
    db.commit()
    db.refresh(p)
    return para_saida(p)


@router.delete("/{produto_id}", status_code=204)
def excluir(produto_id: int, db: Session = Depends(get_db), usuario=Depends(usuario_atual)):
    db.delete(buscar(db, produto_id, usuario))
    db.commit()