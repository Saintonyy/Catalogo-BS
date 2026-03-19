import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LayoutGrid, List, Clock, BookmarkPlus } from 'lucide-react';
import { BrandMark } from '../components/ui/BrandMark';

export function Archive() {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'timeline'>('grid');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [isFilterSaved, setIsFilterSaved] = useState(false);

  const today = new Date();
  const dateStamp = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getFullYear()).slice(-2)}`;

  const collections = [
    { id: '01', year: '2024', name: 'Core Function', szn: '[SZN] FOUNDATION', code: 'FN-01', items: 12, type: 'Apparel' },
    { id: '02', year: '2024', name: 'Night Ops', szn: '[SZN] DARK MATTER', code: 'DM-01', items: 8, type: 'Outerwear' },
    { id: '03', year: '2025', name: 'Urban Camo', szn: '[SZN] SUNSHINE', code: 'SG-01', items: 15, type: 'Accessories' },
  ];

  const filteredCollections = collections.filter(
    (c) => (selectedYear === 'All' || c.year === selectedYear) && (selectedType === 'All' || c.type === selectedType)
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
      {/* Page header */}
      <div className="border-b border-steel/30 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="bs-date text-alloy/30 text-xs block mb-3">{dateStamp}</span>
            <h1 className="bs-headline text-5xl md:text-6xl text-graphite mb-3">
              Archive<sup className="text-sm text-alloy/30 align-super font-normal">®</sup>
            </h1>
            <div className="flex items-center gap-2">
              <span className="bs-label text-alloy/30">BS-ARC</span>
              <span className="text-alloy/20 font-mono text-xs">//</span>
              <span className="bs-label text-alloy/30">3 COLLECTIONS</span>
              <span className="text-alloy/20 font-mono text-xs">//</span>
              <span className="bs-label text-alloy/30">35 ARTIFACTS</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 items-end">
            {/* View toggle */}
            <div className="flex gap-1">
              {[
                { mode: 'grid' as const, icon: <LayoutGrid className="w-3.5 h-3.5" />, label: 'GRID' },
                { mode: 'list' as const, icon: <List className="w-3.5 h-3.5" />, label: 'LIST' },
                { mode: 'timeline' as const, icon: <Clock className="w-3.5 h-3.5" />, label: 'TIME' },
              ].map(({ mode, icon, label }) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`flex items-center gap-1.5 px-3 py-2 bs-label border rounded-sm transition-all ${
                    viewMode === mode
                      ? 'text-lime border-lime/30 bg-lime/10'
                      : 'text-alloy/40 border-steel/30 hover:text-alloy hover:border-steel'
                  }`}
                >
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 neo-surface p-4 rounded-xl">
        <div className="flex flex-wrap gap-3 items-center">
          <span className="bs-label text-alloy/30">FILTERS //</span>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="bg-cloud border border-steel/50 rounded-sm px-3 py-1.5 bs-label text-graphite outline-none focus:border-lime transition-colors"
          >
            <option value="All">[ ALL YEARS ]</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-cloud border border-steel/50 rounded-sm px-3 py-1.5 bs-label text-graphite outline-none focus:border-lime transition-colors"
          >
            <option value="All">[ ALL TYPES ]</option>
            <option value="Apparel">APPAREL</option>
            <option value="Outerwear">OUTERWEAR</option>
            <option value="Accessories">ACCESSORIES</option>
          </select>
        </div>
        <button
          onClick={handleSaveFilter}
          className={`flex items-center gap-2 bs-label transition-colors px-3 py-1.5 border rounded-sm ${
            isFilterSaved
              ? 'text-lime border-lime/30'
              : 'text-alloy/40 border-steel/30 hover:text-alloy hover:border-steel'
          }`}
        >
          <BookmarkPlus className="w-3.5 h-3.5" />
          {isFilterSaved ? '[ SAVED ]' : '[ SAVE FILTER ]'}
        </button>
      </div>

      <div className="space-y-24">
        {filteredCollections.length === 0 && (
          <div className="text-center py-24">
            <BrandMark size="lg" variant="light" className="opacity-10 mb-6" />
            <p className="bs-label text-alloy/30">NO ARTIFACTS MATCH CURRENT FILTERS.</p>
          </div>
        )}

        {filteredCollections.map((collection) => (
          <section key={collection.id} className="relative">
            {/* Collection header */}
            <div className="sticky top-24 z-10 bg-cloud/90 backdrop-blur py-4 mb-8 border-b border-steel/30">
              <div className="flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="bs-label text-alloy/30">BS-ARC-{collection.id}</span>
                    <span className="text-alloy/20 font-mono text-xs">//</span>
                    <span className="bs-date text-alloy/30 text-xs">{collection.year}</span>
                  </div>
                  <h2 className="bs-headline text-2xl text-graphite">{collection.name}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bs-label text-alloy/30">{collection.szn}</span>
                    <span className="text-alloy/20 font-mono text-xs">//</span>
                    <span className="bs-label text-alloy/30">{collection.code}</span>
                    <span className="text-alloy/20 font-mono text-xs">//</span>
                  </div>
                </div>
                <span className="bs-label text-alloy/20">{collection.type} // {collection.items} ITEMS</span>
              </div>
            </div>

            {viewMode === 'grid' && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="p-4 group cursor-pointer hover:border-lime/20 transition-colors">
                    <div className="aspect-[3/4] bg-steel/20 rounded-lg mb-4 overflow-hidden relative">
                      <img
                        src={`https://picsum.photos/seed/archive${collection.id}${i}/400/600?grayscale`}
                        alt={`Archive item ${i}`}
                        className="object-cover w-full h-full mix-blend-multiply opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="bs-label text-alloy/30 block mb-1">BS-AR-{collection.id}-{i + 1}</span>
                    <h4 className="font-bold text-xs uppercase tracking-tight text-graphite group-hover:text-lime transition-colors">
                      Artifact {i + 1}
                    </h4>
                    <span className="bs-label text-alloy/20">ARCHIVE |#{String(i + 1).padStart(3, '0')}|</span>
                  </Card>
                ))}
              </div>
            )}

            {viewMode === 'list' && (
              <div className="space-y-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="p-4 flex items-center gap-6 group cursor-pointer hover:border-lime/20 transition-colors">
                    <div className="w-14 h-14 bg-steel/20 rounded-md overflow-hidden shrink-0">
                      <img
                        src={`https://picsum.photos/seed/archive${collection.id}${i}/100/100?grayscale`}
                        alt={`Archive item ${i}`}
                        className="object-cover w-full h-full mix-blend-multiply opacity-70 group-hover:opacity-100 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex justify-between items-center">
                      <div>
                        <div className="flex items-center gap-3 mb-0.5">
                          <span className="bs-label text-alloy/30">BS-AR-{collection.id}-{i + 1}</span>
                          <span className="bs-label text-alloy/20">|#{String(i + 1).padStart(3, '0')}|</span>
                        </div>
                        <h4 className="font-bold text-sm uppercase tracking-tight text-graphite group-hover:text-lime transition-colors">
                          Artifact {i + 1}
                        </h4>
                      </div>
                      <span className="bs-label text-alloy/30 hover:text-lime transition-colors">[ VIEW ] →</span>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {viewMode === 'timeline' && (
              <div className="relative pl-8 border-l border-steel/30 space-y-12 py-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[41px] top-1 w-3 h-3 bg-lime/20 border border-lime/40 rounded-full" />
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="w-full md:w-1/3">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bs-label text-alloy/30">BS-AR-{collection.id}-{i + 1}</span>
                          <span className="bs-label text-alloy/20">|#{String(i + 1).padStart(3, '0')}|</span>
                        </div>
                        <h4 className="bs-headline text-xl text-graphite mb-2">Artifact {i + 1}</h4>
                        <p className="text-alloy/70 text-sm font-mono leading-relaxed">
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
