'use client';

import { useState } from 'react';
import { dataCategories, Category, DataSource } from './data';
import {
  Building2,
  TrendingUp,
  Droplets,
  Activity,
  BarChart3,
  Users,
  CreditCard,
  Search,
  ExternalLink,
  Database,
  Clock,
  FileText,
  CheckCircle2,
  XCircle
} from 'lucide-react';

const iconMap: Record<string, any> = {
  Building2,
  TrendingUp,
  Droplets,
  Activity,
  BarChart3,
  Users,
  CreditCard,
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = dataCategories.filter(category => {
    if (selectedCategory !== 'all' && category.id !== selectedCategory) {
      return false;
    }
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return (
        category.name.toLowerCase().includes(term) ||
        category.description.toLowerCase().includes(term) ||
        category.sources.some(
          source =>
            source.name.toLowerCase().includes(term) ||
            source.description.toLowerCase().includes(term) ||
            source.provider.toLowerCase().includes(term)
        )
      );
    }
    return true;
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                US Macro Data Catalog
              </h1>
              <p className="text-slate-400 mt-1">
                Professional FX Trading Research Desk • 2-4 Week Macro Framework
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-500">Total Sources</div>
              <div className="text-2xl font-bold text-cyan-400">
                {dataCategories.reduce((acc, cat) => acc + cat.sources.length, 0)}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search data sources, providers, or indicators..."
              className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white placeholder-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Category Pills */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-cyan-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All Categories
          </button>
          {dataCategories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? 'bg-cyan-500 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories and Data Sources */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No data sources found matching your search.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredCategories.map((category) => (
              <CategorySection key={category.id} category={category} searchTerm={searchTerm} />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 backdrop-blur-sm mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-slate-400 text-sm">
          <p>
            Free, public data sources for US macro trading • Built for professional FX/indices/gold traders
          </p>
          <p className="mt-2">
            Data from FRED, Federal Reserve, BLS, BEA, CBOE, Yahoo Finance, and other open sources
          </p>
        </div>
      </footer>
    </main>
  );
}

function CategorySection({ category, searchTerm }: { category: Category; searchTerm: string }) {
  const Icon = iconMap[category.icon];

  const filteredSources = searchTerm
    ? category.sources.filter(
        source =>
          source.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          source.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          source.provider.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : category.sources;

  if (filteredSources.length === 0) return null;

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden">
      {/* Category Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4 flex items-center gap-3">
        <div className="bg-cyan-500/20 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{category.name}</h2>
          <p className="text-slate-300 text-sm mt-1">{category.description}</p>
        </div>
        <div className="ml-auto bg-slate-900/50 px-3 py-1 rounded-full text-cyan-400 font-semibold">
          {filteredSources.length} sources
        </div>
      </div>

      {/* Data Sources */}
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredSources.map((source, index) => (
            <DataSourceCard key={index} source={source} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DataSourceCard({ source }: { source: DataSource }) {
  return (
    <div className="bg-slate-900/50 rounded-lg border border-slate-700 p-4 hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-bold text-lg text-white">{source.name}</h3>
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-cyan-300 transition-colors"
          title="Open source"
        >
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>

      <p className="text-slate-300 text-sm mb-3">{source.description}</p>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs">
          <Database className="w-4 h-4 text-slate-500" />
          <span className="text-slate-400">Provider:</span>
          <span className="text-cyan-400 font-medium">{source.provider}</span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Clock className="w-4 h-4 text-slate-500" />
          <span className="text-slate-400">Frequency:</span>
          <span className="text-white font-medium">{source.frequency}</span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <FileText className="w-4 h-4 text-slate-500" />
          <span className="text-slate-400">Format:</span>
          <span className="text-white font-medium">{source.format}</span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          {source.apiAvailable ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-medium">API Available</span>
            </>
          ) : (
            <>
              <XCircle className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 font-medium">No API (scraping/manual)</span>
            </>
          )}
        </div>
      </div>

      {source.notes && (
        <div className="mt-3 pt-3 border-t border-slate-700">
          <p className="text-xs text-slate-400 italic">{source.notes}</p>
        </div>
      )}
    </div>
  );
}
