import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Bell, Search, Package, Settings } from 'lucide-react';

export function Profile() {
  const [activeTab, setActiveTab] = useState('orders');

  const orders = [
    { id: 'ORD-0992', date: '2025-10-12', status: 'Delivered', total: '$240.00', items: 1 },
    { id: 'ORD-0841', date: '2025-08-04', status: 'Delivered', total: '$480.00', items: 2 },
  ];

  const alerts = [
    { id: '05', name: 'Night Ops II', date: 'Oct 24' },
    { id: '08', name: 'Ghost Shell', date: 'Nov 12' },
  ];

  const savedFilters = [
    { id: 'f1', name: '2024 Outerwear', query: 'Year: 2024, Type: Jacket' },
    { id: 'f2', name: 'Urban Camo Complete', query: 'Collection: Urban Camo' },
  ];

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
            Operative Profile
          </h1>
          <p className="text-alloy font-mono text-sm">ID: OP-7734 // STATUS: ACTIVE</p>
        </div>
        <Button variant="ghost" size="sm" className="text-alloy">Sign Out</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 space-y-2">
          <Button 
            variant={activeTab === 'orders' ? 'primary' : 'ghost'} 
            className="w-full justify-start" 
            onClick={() => setActiveTab('orders')}
          >
            <Package className="w-4 h-4 mr-3" /> Orders
          </Button>
          <Button 
            variant={activeTab === 'alerts' ? 'primary' : 'ghost'} 
            className="w-full justify-start" 
            onClick={() => setActiveTab('alerts')}
          >
            <Bell className="w-4 h-4 mr-3" /> Drop Alerts
          </Button>
          <Button 
            variant={activeTab === 'filters' ? 'primary' : 'ghost'} 
            className="w-full justify-start" 
            onClick={() => setActiveTab('filters')}
          >
            <Search className="w-4 h-4 mr-3" /> Saved Searches
          </Button>
          <Button 
            variant={activeTab === 'settings' ? 'primary' : 'ghost'} 
            className="w-full justify-start" 
            onClick={() => setActiveTab('settings')}
          >
            <Settings className="w-4 h-4 mr-3" /> Settings
          </Button>
        </div>

        <div className="md:col-span-3">
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-tight mb-6">Order History</h2>
              {orders.map(order => (
                <Card key={order.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-bold text-lg font-mono">{order.id}</h3>
                    <p className="text-sm text-alloy">{order.date} // {order.items} ITEMS</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="font-bold">{order.total}</p>
                      <p className="text-xs text-lime uppercase tracking-wider font-bold">{order.status}</p>
                    </div>
                    <Button variant="secondary" size="sm">View</Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-tight mb-6">Active Drop Alerts</h2>
              {alerts.map(alert => (
                <Card key={alert.id} className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg uppercase">[{alert.id}] {alert.name}</h3>
                    <p className="text-sm text-alloy font-mono">Releasing: {alert.date}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-alloy hover:text-graphite">Remove Alert</Button>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'filters' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-tight mb-6">Saved Archive Filters</h2>
              {savedFilters.map(filter => (
                <Card key={filter.id} className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg uppercase">{filter.name}</h3>
                    <p className="text-sm text-alloy font-mono">{filter.query}</p>
                  </div>
                  <Button variant="secondary" size="sm">Apply Filter</Button>
                </Card>
              ))}
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-tight mb-6">Account Settings</h2>
              <Card>
                <p className="text-alloy">Settings module offline. Awaiting system update.</p>
              </Card>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
