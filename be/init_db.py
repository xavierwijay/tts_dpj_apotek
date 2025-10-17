"""
Database initialization script
This script creates the database tables and optionally adds sample data
"""

from app import create_app, db
from app.models import Medicine
from datetime import date
import sys

def init_database():
    """Initialize the database with tables"""
    app = create_app()
    
    with app.app_context():
        try:
            # Drop all tables and recreate them
            print("Dropping existing tables...")
            db.drop_all()
            
            print("Creating database tables...")
            db.create_all()
            
            print("Database tables created successfully!")
            return True
        except Exception as e:
            print(f"Error creating database: {e}")
            return False

def seed_sample_data():
    """Add sample obat data"""
    app = create_app()
    
    with app.app_context():
        try:
            # Check if data already exists
            if Medicine.query.first():
                print("Sample data already exists. Skipping seed operation.")
                return True
            
            sample_obat = [
                {
                    'nama': 'Paracetamol 500mg',
                    'jenis': 'Tablet',
                    'deskripsi': 'Obat penurun demam dan pereda nyeri ringan hingga sedang',
                    'stok': 150,
                    'harga': 5000.00,
                    'tanggal_exp': date(2026, 12, 31)
                },
                {
                    'nama': 'Amoxicillin 500mg',
                    'jenis': 'Kapsul',
                    'deskripsi': 'Antibiotik untuk infeksi bakteri',
                    'stok': 80,
                    'harga': 15000.00,
                    'tanggal_exp': date(2026, 6, 30)
                },
                {
                    'nama': 'OBH Combi Sirup',
                    'jenis': 'Sirup',
                    'deskripsi': 'Obat batuk yang mengandung pereda batuk dan dekongestan',
                    'stok': 45,
                    'harga': 18000.00,
                    'tanggal_exp': date(2025, 8, 15)
                },
                {
                    'nama': 'Vitamin C 1000mg',
                    'jenis': 'Tablet',
                    'deskripsi': 'Suplemen vitamin C untuk meningkatkan daya tahan tubuh',
                    'stok': 200,
                    'harga': 25000.00,
                    'tanggal_exp': date(2027, 3, 20)
                },
                {
                    'nama': 'Betadine Solution 60ml',
                    'jenis': 'Cairan',
                    'deskripsi': 'Antiseptik untuk luka luar',
                    'stok': 60,
                    'harga': 32000.00,
                    'tanggal_exp': date(2026, 11, 10)
                }
            ]
            
            print("Adding sample obat data...")
            for obat_data in sample_obat:
                obat = Medicine(**obat_data)
                db.session.add(obat)
            
            db.session.commit()
            print(f"Successfully added {len(sample_obat)} sample obat!")
            return True
            
        except Exception as e:
            print(f"Error seeding sample data: {e}")
            db.session.rollback()
            return False

def main():
    """Main function to run database initialization"""
    print("Apotek Management System - Database Initialization")
    print("=" * 50)
    
    # Initialize database
    if not init_database():
        print("Failed to initialize database. Exiting.")
        sys.exit(1)
    
    # Ask user if they want to add sample data
    while True:
        response = input("\nDo you want to add sample obat data? (y/n): ").lower().strip()
        if response in ['y', 'yes']:
            seed_sample_data()
            break
        elif response in ['n', 'no']:
            print("Skipping sample data.")
            break
        else:
            print("Please enter 'y' for yes or 'n' for no.")
    
    print("\nDatabase initialization completed!")
    print("\nYou can now start the Flask application by running:")
    print("python app.py")

if __name__ == '__main__':
    main()