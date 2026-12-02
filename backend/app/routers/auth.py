from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db
from app.security import criar_token, gerar_hash, verificar_senha

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", status_code=201)
def cadastrar(dados: schemas.Credenciais, db: Session = Depends(get_db)):
    email = dados.email.lower()
    if db.scalar(select(models.Usuario).where(models.Usuario.email == email)):
        raise HTTPException(400, "E-mail já cadastrado")
    db.add(models.Usuario(email=email, senha_hash=gerar_hash(dados.senha)))
    db.commit()
    return {"mensagem": "Usuário criado"}


@router.post("/login", response_model=schemas.Token)
def entrar(dados: schemas.Credenciais, db: Session = Depends(get_db)):
    usuario = db.scalar(select(models.Usuario).where(models.Usuario.email == dados.email.lower()))
    if not usuario or not verificar_senha(dados.senha, usuario.senha_hash):
        raise HTTPException(401, "E-mail ou senha incorretos")
    return schemas.Token(access_token=criar_token(usuario.id))