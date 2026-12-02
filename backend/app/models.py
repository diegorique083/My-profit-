from decimal import Decimal
from sqlalchemy import ForeignKey, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base

Dinheiro = Numeric(12, 2)


class Usuario(Base):
    __tablename__ = "usuarios"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    senha_hash: Mapped[str] = mapped_column(String(255))


class Produto(Base):
    __tablename__ = "produtos"
    id: Mapped[int] = mapped_column(primary_key=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"), index=True)
    nome: Mapped[str] = mapped_column(String(120))
    custo: Mapped[Decimal] = mapped_column(Dinheiro)
    frete: Mapped[Decimal] = mapped_column(Dinheiro, default=0)
    embalagem: Mapped[Decimal] = mapped_column(Dinheiro, default=0)
    imposto: Mapped[Decimal] = mapped_column(Dinheiro, default=0)
    imposto_tipo: Mapped[str] = mapped_column(String(2), default="%")
    comissao: Mapped[Decimal] = mapped_column(Dinheiro, default=0)
    comissao_tipo: Mapped[str] = mapped_column(String(2), default="%")
    taxa: Mapped[Decimal] = mapped_column(Dinheiro, default=0)
    taxa_tipo: Mapped[str] = mapped_column(String(2), default="%")
    preco_venda: Mapped[Decimal] = mapped_column(Dinheiro)  