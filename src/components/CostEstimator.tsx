import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator, HelpCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function CostEstimator() {
  const [projectType, setProjectType] = useState<'villa' | 'apartment' | 'office' | 'warehouse'>('villa');
  const [area, setArea] = useState<number>(250);
  const [finishing, setFinishing] = useState<'standard' | 'executive' | 'elite'>('executive');
  const [floors, setFloors] = useState<number>(1);
  const [location, setLocation] = useState<'ogun' | 'lagos' | 'abuja' | 'other'>('ogun');

  // Rates in Naira per Square Meter (Nigerian Market Rates 2026 guidelines)
  const baseRates = {
    villa: 260000,
    apartment: 310000,
    office: 350000,
    warehouse: 180000,
  };

  const finishingMultipliers = {
    standard: 0.85, // Standard reliable Nigerian finishes
    executive: 1.0, // High-quality porcelain, clean POP
    elite: 1.45,    // Imported Spanish marble, premium smart automation
  };

  const locationMultipliers = {
    ogun: 1.0,      // Baseline (Ota/Abeokuta logistics)
    lagos: 1.25,    // Marshy terrains requiring piling / high Lekki premium
    abuja: 1.20,    // High capital regulatory and logistics premium
    other: 1.05,    // Other states
  };

  const calculatedEstimate = useMemo(() => {
    const baseRate = baseRates[projectType];
    const finishMult = finishingMultipliers[finishing];
    const locMult = locationMultipliers[location];
    
    // Floor multiplier (foundation reinforcement for multiple floors)
    let floorMult = 1.0;
    if (floors === 2) floorMult = 1.08;
    else if (floors === 3) floorMult = 1.15;
    else if (floors > 3) floorMult = 1.22;

    const rawCost = area * baseRate * finishMult * locMult * floorMult;
    
    // Split into material costs vs professional labor fees
    const structuralLaborCost = rawCost * 0.35;
    const materialCost = rawCost * 0.55;
    const projectManagementFee = rawCost * 0.10;

    return {
      total: Math.round(rawCost),
      materials: Math.round(materialCost),
      labor: Math.round(structuralLaborCost),
      management: Math.round(projectManagementFee),
    };
  }, [projectType, area, finishing, floors, location]);

  const formatNaira = (num: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div id="project-estimator" className="glass-panel rounded-2xl overflow-hidden border border-charcoal-800 relative z-10">
      {/* Absolute Decorative Accent */}
      <div className="absolute top-0 left-0 w-2.5 h-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-700"></div>

      <div className="p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Controls Left */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gold-500/10 text-gold-400 rounded-lg border border-gold-500/20">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-white tracking-tight uppercase">Smart Project Estimator</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">Receive an instant, algorithmic cost estimate based on 2026 Nigerian market standards.</p>
              </div>
            </div>

            {/* Project Type */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-gold-500 uppercase tracking-wider block">Project Architecture</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'villa', label: 'Luxury Villa', sub: 'Custom Estate' },
                  { id: 'apartment', label: 'Apartment Block', sub: 'Multi-Family' },
                  { id: 'office', label: 'Corporate Office', sub: 'HQ / Retail Plaza' },
                  { id: 'warehouse', label: 'Industrial Hub', sub: 'Warehouse / Factory' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setProjectType(t.id as any)}
                    className={`p-3 text-left rounded-xl border text-sm transition-all ${
                      projectType === t.id
                        ? 'bg-gold-500/10 border-gold-500 text-gold-300 shadow-lg shadow-gold-500/5 font-bold'
                        : 'bg-charcoal-900/60 border-charcoal-800 text-zinc-300 hover:border-gold-500/20 hover:bg-charcoal-800/40'
                    }`}
                  >
                    <span className="font-display font-bold block tracking-wide">{t.label}</span>
                    <span className="text-[10px] text-zinc-500 block mt-0.5">{t.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Area Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                <span className="font-mono text-zinc-400">Total Construction Footprint</span>
                <span className="text-gold-400 font-mono text-sm tracking-normal font-bold">{area} sqm</span>
              </div>
              <input
                type="range"
                min="50"
                max="2500"
                step="25"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-gold-500 h-1.5 bg-charcoal-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                <span>50 SQM (Bungalow)</span>
                <span>2,500 SQM (Commercial block)</span>
              </div>
            </div>

            {/* Finishing Grade & Location Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Finishing */}
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold text-gold-500 uppercase tracking-wider block">Material Grade</label>
                <select
                  value={finishing}
                  onChange={(e: any) => setFinishing(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none font-mono"
                >
                  <option value="standard">Standard (Excellent Budget finishing)</option>
                  <option value="executive">Executive (High-end local/POP finishes)</option>
                  <option value="elite">Elite Luxury (Premium imported finishings)</option>
                </select>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold text-gold-500 uppercase tracking-wider block">Construction Location</label>
                <select
                  value={location}
                  onChange={(e: any) => setLocation(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none font-mono"
                >
                  <option value="ogun">Ogun State (Base rate)</option>
                  <option value="lagos">Lagos State (Terrain + piling premium)</option>
                  <option value="abuja">Abuja FCT (Capital logistics premium)</option>
                  <option value="other">Other States</option>
                </select>
              </div>
            </div>

            {/* Floors */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-gold-500 uppercase tracking-wider block">Number of Suspended Floors</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFloors(f)}
                    className={`flex-1 py-2 rounded-lg border text-xs font-mono transition-all ${
                      floors === f
                        ? 'bg-gradient-to-r from-gold-500 to-amber-600 border-gold-500 text-zinc-950 font-bold'
                        : 'bg-charcoal-900/60 border-charcoal-800 text-zinc-300 hover:border-gold-500/20'
                    }`}
                  >
                    {f === 1 ? 'Bungalow' : `${f}F`}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Right */}
          <div className="w-full lg:w-1/2 bg-charcoal-900/50 border border-charcoal-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 blur-2xl rounded-full"></div>
            
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-gold-500 uppercase tracking-widest block">ESTIMATED INVESTMENT CAPITAL</span>
                <div className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight mt-1">
                  {formatNaira(calculatedEstimate.total)}
                </div>
                <p className="text-[10px] text-zinc-400 mt-1.5 flex items-center gap-1.5 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Calculated using Builders Blueprint audited 2026 BOQs
                </p>
              </div>

              {/* Breakdown */}
              <div className="space-y-3.5 pt-4 border-t border-charcoal-800">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse"></span> Premium Structural Materials (55%)
                  </span>
                  <span className="text-zinc-200 font-mono font-semibold">{formatNaira(calculatedEstimate.materials)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Elite Engineering & Labor (35%)
                  </span>
                  <span className="text-zinc-200 font-mono font-semibold">{formatNaira(calculatedEstimate.labor)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span> Site Security & PM Auditing (10%)
                  </span>
                  <span className="text-zinc-200 font-mono font-semibold">{formatNaira(calculatedEstimate.management)}</span>
                </div>
              </div>

              {/* Informational Warning */}
              <div className="bg-charcoal-950/80 p-3.5 rounded-xl border border-charcoal-800/40 text-[11px] text-zinc-400 space-y-1">
                <div className="font-semibold text-zinc-300 flex items-center gap-1 font-display">
                  <Zap className="w-3.5 h-3.5 text-gold-400 shrink-0" /> Ground Conditions Advisory
                </div>
                <p className="leading-relaxed">
                  Estimates assume standard dry load soils. If building in wet locations (e.g., Lekki waterlogged sand or swamp zones), additional deep piling or heavy raft foundations can add 15% - 25% to initial earthwork budgets.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <a
                href="#contact"
                className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-amber-700 text-zinc-950 font-bold rounded-xl text-center text-xs tracking-wider uppercase block transition-all shadow-md shadow-gold-500/10"
              >
                Get Verified Blueprint Quote <ArrowRight className="w-3.5 h-3.5 inline-block ml-1.5 align-text-bottom" />
              </a>
              <span className="text-[9px] text-zinc-500 block text-center mt-2 font-mono">
                This is a preliminary estimation. Actual architectural requirements govern final contract quotes.
              </span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
