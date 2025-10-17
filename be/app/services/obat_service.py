from app import db
from app.models import Medicine, medicine_schema, medicines_schema
from marshmallow import ValidationError

class ObatService:

    @staticmethod
    def get_all_obat():
        """Get all obat"""
        try:
            obat_list = Medicine.query.all()
            return medicines_schema.dump(obat_list)
        except Exception as e:
            raise Exception(f"Error retrieving obat: {str(e)}")
    
    @staticmethod
    def get_obat_by_id(obat_id):
        """Get obat by ID"""
        try:
            obat = Medicine.query.get(obat_id)
            if not obat:
                return None
            return medicine_schema.dump(obat)
        except Exception as e:
            raise Exception(f"Error retrieving obat: {str(e)}")

    @staticmethod
    def create_obat(obat_data):
        """Create a new obat"""
        try:
            validated_data = medicine_schema.load(obat_data)
            obat = Medicine(**validated_data)
            db.session.add(obat)
            db.session.commit()
            return medicine_schema.dump(obat), None
        except ValidationError as e:
            return None, e.messages
        except Exception as e:
            db.session.rollback()
            raise Exception(f"Error creating obat: {str(e)}")

    @staticmethod
    def update_obat(obat_id, obat_data):
        """Update an existing obat"""
        try:
            obat = Medicine.query.get(obat_id)
            if not obat:
                return None, "Obat not found"
            
            validated_data = medicine_schema.load(obat_data, partial=True)
            
            for key, value in validated_data.items():
                    setattr(obat, key, value)

            db.session.commit()
            return medicine_schema.dump(obat), None
        except ValidationError as e:
            return None, e.messages
        except Exception as e:
            db.session.rollback()
            raise Exception(f"Error updating obat: {str(e)}")
    
    @staticmethod
    def delete_obat(obat_id):
        """Soft delete an obat"""
        try:
            obat = Medicine.query.get(obat_id)
            if not obat:
                return False

            db.session.delete(obat)
            db.session.commit()
            return True
        except Exception as e:
            db.session.rollback()
            raise Exception(f"Error deleting obat: {str(e)}")
    
    @staticmethod
    def search_obat(query):
        """Search obat by nama or jenis"""
        try:
            search_filter = db.or_(
                Medicine.nama.ilike(f'%{query}%'),
                Medicine.jenis.ilike(f'%{query}%')
            )

            obat_list = Medicine.query.filter(search_filter).all()

            return medicines_schema.dump(obat_list)
        except Exception as e:
            raise Exception(f"Error searching obat: {str(e)}")
                