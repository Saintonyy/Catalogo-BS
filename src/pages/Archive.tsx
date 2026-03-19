import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LayoutGrid, List, Clock, BookmarkPlus } from 'lucide-react';

export function Archive() {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'timeline'>('grid');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [isFilterSaved, setIsFilterSaved] = useState(false);

  const collections = [
    { id: '01', year: '2024', name: 'Core Function', items: 12, type: 'Apparel' },
    { id: '02', year: '2024', name: 'Night Ops', items: 8, type: 'Outerwear' },
    { id: '03', year: '2025', name: 'Urban Camo', items: 15, type: 'Accessories' },
  ];

  const filteredCollections = collections.filter(c => 
    (selectedYear === 'All' || c.year === selectedYear) &&
    (selectedType === 'All' || c.type === selectedType)
  );

  const handleSaveFilter = () => {
    setIsFilterSaved(true);
    setTimeout(() => setIsFilterSaved(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-12"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-steel/50 pb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-4 flex items-center gap-4">
            <span className="text-lime font-mono">*</span>
            Archive
          </h1>
          <p className="text-alloy max-w-xl">
            A chronological record of past drops, collections, and experiments. The history of the Bold Star system.
          </p>
        </div>
        <div className="flex flex-col gap-4 items-end">
          <div className="flex gap-2">
            <Button 
              variant={viewMode === 'grid' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button 
              variant={viewMode === 'list' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button 
              variant={viewMode === 'timeline' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => setViewMode('timeline')}
            >
              <Clock className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 neo-surface p-4 rounded-xl">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="font-mono text-sm text-alloy uppercase">Filters //</span>
          
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(e.target.value)}
            className="bg-cloud border border-steel/50 rounded-md px-3 py-1.5 text-sm font-medium outline-none focus:border-lime"
          >
            <option value="All">All Years</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>

          <select 
            value={selectedType} 
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-cloud border border-steel/50 rounded-md px-3 py-1.5 text-sm font-medium outline-none focus:border-lime"
          >
            <option value="All">All Types</option>
            <option value="Apparel">Apparel</option>
            <option value="Outerwear">Outerwear</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleSaveFilter}
          className={isFilterSaved ? "text-lime" : "text-alloy hover:text-graphite"}
        >
          <BookmarkPlus className="w-4 h-4 mr-2" />
          {isFilterSaved ? "Filter Saved" : "Save Filter"}
        </Button>
      </div>

      <div className="space-y-24">
        {filteredCollections.length === 0 && (
          <div className="text-center py-24 text-alloy font-mono">
            NO ARTIFACTS MATCH CURRENT FILTERS.
          </div>
        )}

        {filteredCollections.map((collection, idx) => (
          <section key={collection.id} className="relative">
            <div className="sticky top-20 z-10 bg-cloud/90 backdrop-blur py-4 mb-8 flex items-center justify-between border-b border-steel/30">
              <h2 className="text-2xl font-bold uppercase tracking-tight">
                <span className="font-mono text-alloy mr-4">[{collection.id}]</span>
                {collection.name}
              </h2>
              <span className="font-mono text-sm text-alloy">{collection.year} // {collection.type} // {collection.items} ITEMS</span>
            </div>
            
            {viewMode === 'grid' && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="p-4 group cursor-pointer hover:bg-steel/10 transition-colors">
                    <div className="aspect-[3/4] bg-steel/20 rounded-lg mb-4 overflow-hidden relative">
                      <img 
                        src={`https://picsum.photos/seed/archive${collection.id}${i}/400/600?grayscale`} 
                        alt={`Archive item ${i}`}
                        className="object-cover w-full h-full mix-blend-multiply opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-graphite/0 group-hover:bg-graphite/10 transition-colors" />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-sm mb-1 uppercase">Artifact {i+1}</h4>
                        <p className="text-alloy text-xs font-mono">BS-AR-{collection.id}-{i+1}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {viewMode === 'list' && (
              <div className="space-y-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="p-4 flex items-center gap-6 group cursor-pointer hover:bg-steel/10 transition-colors">
                    <div className="w-16 h-16 bg-steel/20 rounded-md overflow-hidden shrink-0">
                      <img 
                        src={`https://picsum.photos/seed/archive${collection.id}${i}/100/100?grayscale`} 
                        alt={`Archive item ${i}`}
                        className="object-cover w-full h-full mix-blend-multiply opacity-70 group-hover:opacity-100 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-lg uppercase">Artifact {i+1}</h4>
                        <p className="text-alloy text-sm font-mono">BS-AR-{collection.id}-{i+1}</p>
                      </div>
                      <Button variant="ghost" size="sm">View Details</Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {viewMode === 'timeline' && (
              <div className="relative pl-8 border-l-2 border-steel/30 space-y-12 py-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-cloud border-2 border-graphite" />
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="w-full md:w-1/3">
                        <h4 className="font-bold text-xl uppercase mb-2">Artifact {i+1}</h4>
                        <p className="text-alloy text-sm font-mono mb-4">BS-AR-{collection.id}-{i+1}</p>
                        <p className="text-graphite/80 text-sm">
                          Experimental piece developed during the {collection.name} phase. Focus on utility and stark contrast.
                        </p>
                      </div>
                      <div className="w-full md:w-2/3 aspect-video bg-steel/20 rounded-xl overflow-hidden">
                        <img 
                          src={`https://picsum.photos/seed/archive${collection.id}${i}wide/800/450?grayscale`} 
                          alt={`Archive item ${i}`}
                          className="object-cover w-full h-full mix-blend-multiply opacity-80"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </motion.div>
  );
}
