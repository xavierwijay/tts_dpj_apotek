from flask import Blueprint, request, jsonify
from app.services import ObatService

obat_bp = Blueprint('obat', __name__, url_prefix='/api/obat')

@obat_bp.route('/', methods=['GET'])
def get_all_obat():
    """Get all obat"""
    try:
        obat_list = ObatService.get_all_obat()
        
        return jsonify({
            'success': True,
            'data': obat_list,
            'message': 'Obat retrieved successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Failed to retrieve obat'
        }), 500

@obat_bp.route('/<int:obat_id>', methods=['GET'])
def get_obat(obat_id):
    """Get a specific obat by ID"""
    try:
        obat = ObatService.get_obat_by_id(obat_id)
        
        if not obat:
            return jsonify({
                'success': False,
                'message': 'Obat not found'
            }), 404
        
        return jsonify({
            'success': True,
            'data': obat,
            'message': 'Obat retrieved successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Failed to retrieve obat'
        }), 500

@obat_bp.route('/', methods=['POST'])
def create_obat():
    """Create a new obat"""
    try:
        obat_data = request.get_json()
        
        if not obat_data:
            return jsonify({
                'success': False,
                'message': 'No data provided'
            }), 400
        
        obat, error = ObatService.create_obat(obat_data)
        
        if error:
            return jsonify({
                'success': False,
                'errors': error,
                'message': 'Validation failed'
            }), 400
        
        return jsonify({
            'success': True,
            'data': obat,
            'message': 'Obat created successfully'
        }), 201
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Failed to create obat'
        }), 500

@obat_bp.route('/<int:obat_id>', methods=['PUT'])
def update_obat(obat_id):
    """Update an existing obat"""
    try:
        obat_data = request.get_json()
        
        if not obat_data:
            return jsonify({
                'success': False,
                'message': 'No data provided'
            }), 400
        
        obat, error = ObatService.update_obat(obat_id, obat_data)
        
        if error == "Obat not found":
            return jsonify({
                'success': False,
                'message': 'Obat not found'
            }), 404
        
        if error:
            return jsonify({
                'success': False,
                'errors': error,
                'message': 'Validation failed'
            }), 400
        
        return jsonify({
            'success': True,
            'data': obat,
            'message': 'Obat updated successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Failed to update obat'
        }), 500

@obat_bp.route('/<int:obat_id>', methods=['DELETE'])
def delete_obat(obat_id):
    """Delete an obat"""
    try:
        result = ObatService.delete_obat(obat_id)
        
        if not result:
            return jsonify({
                'success': False,
                'message': 'Obat not found'
            }), 404
        
        return jsonify({
            'success': True,
            'message': 'Obat deleted successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Failed to delete obat'
        }), 500

@obat_bp.route('/search', methods=['GET'])
def search_obat():
    """Search obat by nama or jenis"""
    try:
        query = request.args.get('q', '').strip()
        
        if not query:
            return jsonify({
                'success': False,
                'message': 'Search query is required'
            }), 400
        
        obat_list = ObatService.search_obat(query)
        
        return jsonify({
            'success': True,
            'data': obat_list,
            'message': f'Found {len(obat_list)} obat(s)'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Failed to search obat'
        }), 500

@obat_bp.route('/health', methods=['GET'])
def health_check():
    """API health check endpoint"""
    return jsonify({
        'success': True,
        'message': 'Obat API is running',
        'version': '1.0.0'
    }), 200