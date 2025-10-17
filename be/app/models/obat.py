from app import db
from datetime import datetime
from marshmallow import Schema, fields

class Medicine(db.Model):
    __tablename__ = 'medicines'
    
    id = db.Column(db.Integer, primary_key=True)
    nama = db.Column(db.String(100), nullable=False)
    jenis = db.Column(db.String(100), nullable=False)
    deskripsi = db.Column(db.Text, nullable=True)
    stok = db.Column(db.Integer, default=0, nullable=False)
    harga = db.Column(db.Numeric(10, 2), nullable=False)
    tanggal_exp = db.Column(db.Date, nullable=True)
    
    created_at = db.Column(db.DateTime, default=datetime.now)
    updated_at = db.Column(db.DateTime, default=datetime.now, onupdate=datetime.now)
    
    def __repr__(self):
        return f'<Medicine {self.nama}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'nama': self.nama,
            'jenis': self.jenis,
            'deskripsi': self.deskripsi,
            'stok': self.stok,
            'harga': float(self.harga) if self.harga else None,
            'tanggal_exp': self.tanggal_exp.isoformat() if self.tanggal_exp else None,
            'created_at': self.created_at.isoformat() if self.created_at else None, 
            'updated_at': self.updated_at.isoformat() if self.updated_at else None, 
        }
    
class MedicineSchema(Schema):
    id = fields.Int(dump_only=True)
    nama = fields.Str(required=True, validate=lambda x: len(x.strip()) > 0)
    jenis = fields.Str(required=True, validate=lambda x: len(x.strip()) > 0)
    deskripsi = fields.Str(allow_none=True)
    stok = fields.Int(required=True)
    harga = fields.Decimal(required=True, places=2)
    tanggal_exp = fields.Date(allow_none=True)
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)

medicine_schema = MedicineSchema()
medicines_schema = MedicineSchema(many=True)