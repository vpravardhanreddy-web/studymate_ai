import React, { useState } from 'react';
import { 
  Search, 
  FileText, 
  Download, 
  Trash2, 
  Eye,
  Calendar,
  Filter,
  Grid,
  List
} from 'lucide-react';

interface Document {
  id: string;
  name: string;
  size: number;
  uploadDate: Date;
  pages: number;
  category: string;
  status: 'processed' | 'processing' | 'error';
  thumbnail?: string;
}

export function DocumentLibrary() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const documents: Document[] = [
    {
      id: '1',
      name: 'Machine Learning Fundamentals.pdf',
      size: 2450000,
      uploadDate: new Date('2024-01-15'),
      pages: 45,
      category: 'Computer Science',
      status: 'processed'
    },
    {
      id: '2',
      name: 'Database Systems Chapter 5.pdf',
      size: 1800000,
      uploadDate: new Date('2024-01-14'),
      pages: 28,
      category: 'Computer Science',
      status: 'processed'
    },
    {
      id: '3',
      name: 'Calculus III - Vector Functions.pdf',
      size: 3200000,
      uploadDate: new Date('2024-01-13'),
      pages: 67,
      category: 'Mathematics',
      status: 'processed'
    },
    {
      id: '4',
      name: 'Linear Algebra Notes.pdf',
      size: 1950000,
      uploadDate: new Date('2024-01-12'),
      pages: 38,
      category: 'Mathematics',
      status: 'processed'
    },
    {
      id: '5',
      name: 'Physics - Quantum Mechanics.pdf',
      size: 4100000,
      uploadDate: new Date('2024-01-11'),
      pages: 89,
      category: 'Physics',
      status: 'processing'
    },
    {
      id: '6',
      name: 'Organic Chemistry Reactions.pdf',
      size: 2750000,
      uploadDate: new Date('2024-01-10'),
      pages: 52,
      category: 'Chemistry',
      status: 'processed'
    }
  ];

  const categories = ['all', ...new Set(documents.map(doc => doc.category))];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processed': return 'text-green-600 bg-green-50';
      case 'processing': return 'text-yellow-600 bg-yellow-50';
      case 'error': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const DocumentCard = ({ doc }: { doc: Document }) => (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <div className="opacity-0 group-hover:opacity-100 flex gap-2 transition-opacity">
          <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
            <Download className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-2 rounded-lg bg-red-50 hover:bg-red-100 transition-colors">
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>
      
      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{doc.name}</h3>
      
      <div className="space-y-2 text-sm text-gray-600 mb-4">
        <div className="flex justify-between">
          <span>Size</span>
          <span>{formatFileSize(doc.size)}</span>
        </div>
        <div className="flex justify-between">
          <span>Pages</span>
          <span>{doc.pages}</span>
        </div>
        <div className="flex justify-between">
          <span>Category</span>
          <span>{doc.category}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
          {doc.status}
        </span>
        <span className="text-xs text-gray-500">
          {doc.uploadDate.toLocaleDateString()}
        </span>
      </div>
    </div>
  );

  const DocumentRow = ({ doc }: { doc: Document }) => (
    <div className="bg-white p-4 rounded-xl border border-gray-100 hover:shadow-md transition-all group">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <FileText className="w-4 h-4 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 truncate">{doc.name}</h3>
          <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
            <span>{doc.category}</span>
            <span>{formatFileSize(doc.size)}</span>
            <span>{doc.pages} pages</span>
            <span>{doc.uploadDate.toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
            {doc.status}
          </span>
          
          <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
            <button className="p-1 rounded hover:bg-gray-100 transition-colors">
              <Eye className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-1 rounded hover:bg-gray-100 transition-colors">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-1 rounded hover:bg-red-50 transition-colors">
              <Trash2 className="w-4 h-4 text-red-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Document Library</h1>
          <p className="text-gray-600 mt-1">Manage and organize your study materials</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Showing {filteredDocuments.length} of {documents.length} documents
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>Total Size: {formatFileSize(documents.reduce((sum, doc) => sum + doc.size, 0))}</span>
            <span>•</span>
            <span>Categories: {categories.length - 1}</span>
          </div>
        </div>
      </div>

      {/* Documents */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredDocuments.map(doc => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredDocuments.map(doc => (
            <DocumentRow key={doc.id} doc={doc} />
          ))}
        </div>
      )}

      {filteredDocuments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No documents found</h3>
          <p className="text-gray-600">Try adjusting your search or upload some documents to get started.</p>
        </div>
      )}
    </div>
  );
}