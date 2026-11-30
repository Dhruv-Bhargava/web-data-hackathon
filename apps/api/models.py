from datetime import date

from sqlalchemy import CheckConstraint, ForeignKey, Index, String, Text, UniqueConstraint
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class Entity(Base):
    __tablename__ = "entities"
    __table_args__ = (
        CheckConstraint("kind IN ('person','startup','organisation','event')", name="entity_kind"),
        Index("ix_entities_discovery", "kind", "location", "sector", "name", "id"),
    )

    id: Mapped[str] = mapped_column(String(128), primary_key=True)
    kind: Mapped[str] = mapped_column(String(20))
    name: Mapped[str] = mapped_column(String(255), index=True)
    location: Mapped[str] = mapped_column(String(100))
    sector: Mapped[str] = mapped_column(String(100))
    summary: Mapped[str] = mapped_column(Text)
    published: Mapped[bool] = mapped_column(default=False)


class Role(Base):
    __tablename__ = "entity_roles"

    entity_id: Mapped[str] = mapped_column(ForeignKey("entities.id", ondelete="CASCADE"), primary_key=True)
    role: Mapped[str] = mapped_column(String(40), primary_key=True, index=True)


class Relationship(Base):
    __tablename__ = "entity_relationships"

    origin_id: Mapped[str] = mapped_column(ForeignKey("entities.id", ondelete="CASCADE"), primary_key=True)
    target_id: Mapped[str] = mapped_column(ForeignKey("entities.id", ondelete="CASCADE"), primary_key=True, index=True)
    kind: Mapped[str] = mapped_column(String(40), primary_key=True)


class Source(Base):
    __tablename__ = "sources"

    id: Mapped[int] = mapped_column(primary_key=True)
    url: Mapped[str] = mapped_column(String(1800), unique=True)
    title: Mapped[str] = mapped_column(String(255))


class Claim(Base):
    __tablename__ = "claims"
    __table_args__ = (
        UniqueConstraint("entity_id", "field", "source_id"),
        CheckConstraint("status IN ('unverified','source_checked')", name="claim_status"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    entity_id: Mapped[str] = mapped_column(ForeignKey("entities.id", ondelete="CASCADE"), index=True)
    source_id: Mapped[int] = mapped_column(ForeignKey("sources.id", ondelete="RESTRICT"))
    field: Mapped[str] = mapped_column(String(40))
    value: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String(24))
    checked_on: Mapped[date | None]
