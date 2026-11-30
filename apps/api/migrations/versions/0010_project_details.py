"""Add project objectives, notes and archival state."""
from alembic import op
import sqlalchemy as sa

revision = "0010"
down_revision = "0009"
branch_labels = None
depends_on = None


def upgrade():
    op.add_column("projects", sa.Column("objective", sa.Text(), nullable=False, server_default=""))
    op.add_column("projects", sa.Column("notes", sa.Text(), nullable=False, server_default=""))
    op.add_column("projects", sa.Column("archived", sa.Boolean(), nullable=False, server_default=sa.false()))


def downgrade():
    op.drop_column("projects", "archived")
    op.drop_column("projects", "notes")
    op.drop_column("projects", "objective")
