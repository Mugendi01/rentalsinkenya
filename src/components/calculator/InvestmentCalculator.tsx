'use client';

import React, { useState, useMemo } from 'react';
import { formatKES, buildWhatsAppUrl } from '@/lib/formatters';
import {
  Calculator,
  TrendingUp,
  AlertCircle,
  MessageCircle,
  HelpCircle,
  DollarSign,
  PackageCheck,
  Building2,
  Receipt,
  ArrowRight,
} from 'lucide-react';

interface InvestmentCalculatorProps {
  initialPrice?: number;
  initialNightlyRate?: number;
  initialOccupancy?: number;
  whatsappNumber?: string;
  isCompact?: boolean;
}

export default function InvestmentCalculator({
  initialPrice = 350000,
  initialNightlyRate = 4500,
  initialOccupancy = 70,
  whatsappNumber = '254100382352',
}: InvestmentCalculatorProps) {
  const [activeTab, setActiveTab] = useState<'buyer' | 'seller'>('buyer');

  // 1. BUYER TAKEOVER CALCULATOR
  const [takeoverPrice, setTakeoverPrice] = useState<number>(initialPrice);
  const [monthlyRent, setMonthlyRent] = useState<number>(25000);
  const [serviceCharge, setServiceCharge] = useState<number>(5500);
  const [utilities, setUtilities] = useState<number>(4000);
  const [internet, setInternet] = useState<number>(3500);
  const [cleaning, setCleaning] = useState<number>(4500);
  const [otherExpenses, setOtherExpenses] = useState<number>(2500);
  const [nightlyRate, setNightlyRate] = useState<number>(initialNightlyRate);
  const [occupancyPercent, setOccupancyPercent] = useState<number>(initialOccupancy);

  const buyerStats = useMemo(() => {
    const bookedNightsPerMonth = Math.round((occupancyPercent / 100) * 30.4);
    const estMonthlyRevenue = Math.round(bookedNightsPerMonth * nightlyRate);
    const estAnnualRevenue = estMonthlyRevenue * 12;

    const estMonthlyExpenses =
      monthlyRent + serviceCharge + utilities + internet + cleaning + otherExpenses;
    const estAnnualExpenses = estMonthlyExpenses * 12;

    const estMonthlyProfit = estMonthlyRevenue - estMonthlyExpenses;
    const estAnnualProfit = estMonthlyProfit * 12;

    const paybackPeriodYears =
      estAnnualProfit > 0 && takeoverPrice > 0
        ? (takeoverPrice / estAnnualProfit).toFixed(1)
        : 'N/A';

    const paybackPeriodMonths =
      estMonthlyProfit > 0 && takeoverPrice > 0
        ? (takeoverPrice / estMonthlyProfit).toFixed(1)
        : 'N/A';

    return {
      bookedNightsPerMonth,
      estMonthlyRevenue,
      estMonthlyExpenses,
      estMonthlyProfit,
      estAnnualRevenue,
      estAnnualProfit,
      paybackPeriodYears,
      paybackPeriodMonths,
    };
  }, [
    takeoverPrice,
    monthlyRent,
    serviceCharge,
    utilities,
    internet,
    cleaning,
    otherExpenses,
    nightlyRate,
    occupancyPercent,
  ]);

  // 2. SELLER SETUP CALCULATOR
  const [furnitureEquipment, setFurnitureEquipment] = useState<number>(140000);
  const [electronics, setElectronics] = useState<number>(65000);
  const [kitchenEquipment, setKitchenEquipment] = useState<number>(30000);
  const [decor, setDecor] = useState<number>(20000);
  const [otherAssets, setOtherAssets] = useState<number>(15000);
  const [landlordDeposit, setLandlordDeposit] = useState<number>(25000);
  const [goodwill, setGoodwill] = useState<number>(0);

  const sellerStats = useMemo(() => {
    const totalAssetValue =
      furnitureEquipment + electronics + kitchenEquipment + decor + otherAssets;
    const totalAskingPrice = totalAssetValue + landlordDeposit + goodwill;

    return {
      totalAssetValue,
      deposit: landlordDeposit,
      goodwill,
      totalAskingPrice,
    };
  }, [
    furnitureEquipment,
    electronics,
    kitchenEquipment,
    decor,
    otherAssets,
    landlordDeposit,
    goodwill,
  ]);

  const whatsappInquiryText =
    activeTab === 'buyer'
      ? `Hello Rentals Kenya, I ran an Airbnb Takeover calculation with Takeover Price: ${formatKES(takeoverPrice)}, Monthly Rent: ${formatKES(monthlyRent)}, and Nightly Rate: ${formatKES(nightlyRate)}. I would like to review available units matching this profile.`
      : `Hello Rentals Kenya, I calculated an Airbnb Setup Asking Price of ${formatKES(sellerStats.totalAskingPrice)} (Assets: ${formatKES(sellerStats.totalAssetValue)}, Deposit: ${formatKES(sellerStats.deposit)}). I would like to consult on listing my Airbnb setup.`;

  const whatsappUrl = buildWhatsAppUrl(whatsappNumber, whatsappInquiryText);

  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-200/90 shadow-sm overflow-hidden">
      {/* Top Banner */}
      <div className="bg-brand-darkest p-6 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
            <Calculator className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Airbnb Setup & Yield Calculator
            </h2>
            <p className="text-xs text-slate-300">
              Interactive financial modeling for acquiring setups and pricing turnkey units.
            </p>
          </div>
        </div>

        {/* Tab Switcher Pills */}
        <div className="bg-white/10 p-1.5 rounded-full flex items-center w-full sm:w-auto border border-white/15">
          <button
            onClick={() => setActiveTab('buyer')}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer text-center ${
              activeTab === 'buyer'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Buyer Takeover
          </button>
          <button
            onClick={() => setActiveTab('seller')}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer text-center ${
              activeTab === 'seller'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Seller Valuation
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6 sm:p-10 space-y-8">
        {/* TAB 1: BUYER TAKEOVER CALCULATOR */}
        {activeTab === 'buyer' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Inputs */}
              <div className="lg:col-span-7 space-y-5">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-emerald-600" />
                    <span>Operating Variables (KES)</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Adjust numeric values to project gross revenue, net margin, and payback timeline.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Takeover Asking Price
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={takeoverPrice || ''}
                        onChange={(e) => setTakeoverPrice(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                        placeholder="350000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Monthly Rent
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={monthlyRent || ''}
                        onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Service Charge
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={serviceCharge || ''}
                        onChange={(e) => setServiceCharge(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Utilities & WiFi
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={utilities + internet || ''}
                        onChange={(e) => setUtilities(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Cleaning & Turnover
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={cleaning || ''}
                        onChange={(e) => setCleaning(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Average Nightly Rate
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={nightlyRate || ''}
                        onChange={(e) => setNightlyRate(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Estimated Occupancy (%)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={occupancyPercent || ''}
                        onChange={(e) => setOccupancyPercent(Number(e.target.value) || 0)}
                        className="w-full pr-10 pl-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                      />
                      <span className="absolute right-4 top-3 text-xs font-bold text-slate-400">%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Outputs (Right 5 Cols) */}
              <div className="lg:col-span-5 bg-brand-darkest text-white p-7 sm:p-8 rounded-[2.5rem] space-y-6 shadow-xl border border-white/10">
                <div className="border-b border-white/10 pb-3">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">
                    Projections Model
                  </span>
                  <h4 className="text-xl font-black text-white mt-0.5">Takeover Performance</h4>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span className="text-slate-400">Estimated Monthly Revenue</span>
                    <span className="text-sm font-bold text-white">
                      {formatKES(buyerStats.estMonthlyRevenue)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span className="text-slate-400">Estimated Monthly Expenses</span>
                    <span className="text-sm font-bold text-rose-400">
                      -{formatKES(buyerStats.estMonthlyExpenses)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2.5 bg-white/10 px-4 rounded-2xl">
                    <span className="font-bold text-emerald-300">Estimated Monthly Profit</span>
                    <span className="text-base font-black text-emerald-400">
                      {formatKES(buyerStats.estMonthlyProfit)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span className="text-slate-400">Estimated Annual Profit</span>
                    <span className="text-sm font-bold text-emerald-400">
                      {formatKES(buyerStats.estAnnualProfit)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2.5 bg-emerald-950/60 border border-emerald-500/30 px-4 rounded-2xl">
                    <span className="font-bold text-emerald-300">Estimated Payback Period</span>
                    <span className="text-sm font-black text-white">
                      {buyerStats.paybackPeriodMonths} Months (~{buyerStats.paybackPeriodYears} Yrs)
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow transition-all hover:scale-105 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Discuss Units with an Advisor</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SELLER SETUP CALCULATOR */}
        {activeTab === 'seller' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Inputs */}
              <div className="lg:col-span-7 space-y-5">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <PackageCheck className="w-4 h-4 text-emerald-600" />
                    <span>Seller Asset Inventory & Valuation (KES)</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Itemize physical furnishings, appliances, deposits, and goodwill.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Furniture & Equipment
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={furnitureEquipment || ''}
                        onChange={(e) => setFurnitureEquipment(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                        placeholder="140000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Electronics & Smart Locks
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={electronics || ''}
                        onChange={(e) => setElectronics(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                        placeholder="65000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Kitchen Cookware & Cutlery
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={kitchenEquipment || ''}
                        onChange={(e) => setKitchenEquipment(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                        placeholder="30000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Decor & Soft Furnishings
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={decor || ''}
                        onChange={(e) => setDecor(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                        placeholder="20000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Landlord Security Deposit
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={landlordDeposit || ''}
                        onChange={(e) => setLandlordDeposit(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                        placeholder="25000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Goodwill (Optional Setup Premium)
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-xs font-bold text-slate-400">KES</span>
                      <input
                        type="number"
                        value={goodwill || ''}
                        onChange={(e) => setGoodwill(Number(e.target.value) || 0)}
                        className="w-full pl-14 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:bg-white"
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Output */}
              <div className="lg:col-span-5 bg-brand-darkest text-white p-7 sm:p-8 rounded-[2.5rem] space-y-6 shadow-xl border border-white/10">
                <div className="border-b border-white/10 pb-3">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">
                    Valuation Model
                  </span>
                  <h4 className="text-xl font-black text-white mt-0.5">Setup Asking Valuation</h4>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span className="text-slate-400">Total Physical Asset Value</span>
                    <span className="text-sm font-bold text-white">
                      {formatKES(sellerStats.totalAssetValue)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span className="text-slate-400">+ Landlord Deposit</span>
                    <span className="text-sm font-bold text-emerald-400">
                      +{formatKES(sellerStats.deposit)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 border-b border-white/10">
                    <span className="text-slate-400">+ Goodwill</span>
                    <span className="text-sm font-bold text-emerald-400">
                      +{formatKES(sellerStats.goodwill)}
                    </span>
                  </div>

                  <div className="p-4 bg-emerald-950/60 border border-emerald-500/30 rounded-2xl space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-300">
                      Calculated Asking Price
                    </span>
                    <div className="text-2xl font-black text-emerald-400">
                      {formatKES(sellerStats.totalAskingPrice)}
                    </div>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow transition-all hover:scale-105 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>List Your Airbnb Setup with Rentals Kenya</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-extrabold block text-amber-950 tracking-wide">
              ESTIMATES ONLY — ACTUAL PERFORMANCE MAY VARY.
            </span>
            <p className="leading-relaxed text-amber-900/90">
              Financial calculations, revenue models, expense ratios, and payback periods are indicative projections based solely on your entered numeric values and historical Nairobi hospitality benchmarks. Rentals Kenya does not guarantee rental yield, platform bookings, or specific financial results.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
