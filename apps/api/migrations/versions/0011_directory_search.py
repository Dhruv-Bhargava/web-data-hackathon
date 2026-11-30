"""Index published profiles and checked evidence for full-text discovery."""
from alembic import op

revision = "0011"
down_revision = "0010"
branch_labels = None
depends_on = None


def upgrade():
    op.execute("""
        CREATE INDEX ix_entities_checked_search ON entities
        USING gin (to_tsvector('simple', name || ' ' || summary || ' ' || sector || ' ' || location))
        WHERE published IS TRUE
    """)
    op.execute("""
        CREATE INDEX ix_claims_checked_search ON claims
        USING gin (to_tsvector('simple', value))
        WHERE status = 'source_checked'
    """)


def downgrade():
    op.drop_index("ix_claims_checked_search", table_name="claims")
    op.drop_index("ix_entities_checked_search", table_name="entities")
