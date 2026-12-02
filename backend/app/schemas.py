from decimal import Decimal
from typing import Literal
from pydantic import BaseModel, Field


class Credenciais(BaseModel):
    email: str = Field(pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    senha: str = Field(min_length=6)


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class ProdutoEntrada(BaseModel):
    nome: str = Field(min_length=1, max_length=120)
    custo: Decimal = Field(ge=0)
    frete: Decimal = Field(default=Decimal("0"), ge=0)
    embalagem: Decimal = Field(default=Decimal("0"), ge=0)
    imposto: Decimal = Field(default=Decimal("0"), ge=0)
    imposto_tipo: Literal["%", "R$"] = "%"
    comissao: Decimal = Field(default=Decimal("0"), ge=0)
    comissao_tipo: Literal["%", "R$"] = "%"
    taxa: Decimal = Field(default=Decimal("0"), ge=0)
    taxa_tipo: Literal["%", "R$"] = "%"
    preco_venda: Decimal = Field(gt=0)


class ProdutoSaida(ProdutoEntrada):
    id: int
    custo_total: Decimal
    lucro: Decimal
    margem: Decimal
    markup: Decimal