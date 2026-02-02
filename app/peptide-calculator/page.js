"use client";
import React, { useState, useMemo } from 'react';
import { SYRINGES, VIAL_QUANTITIES, WATER_VOLUMES, DOSE_AMOUNTS } from './constants';
// import { SyringeType } from './types';
import SelectorGroup from './SelectorGroup';
import RulerDisplay from './RulerDisplay';

const App = () => {
  const [selectedSyringe, setSelectedSyringe] = useState(SYRINGES[2]); // Default 1.0ml
  const [vialQty, setVialQty] = useState(15); // Default 15mg
  const [waterQty, setWaterQty] = useState(2); // Default 2ml
  const [doseMcg, setDoseMcg] = useState(100); // Default 100mcg

  /**
   * CALCULATION LOGIC:
   * 1. Total mg in vial (e.g., 5mg)
   * 2. Total water added (e.g., 2ml)
   * 3. Concentration = (mg * 1000) / water_ml  => mcg / ml
   * 4. Desired Dose in mcg (e.g., 250mcg)
   * 5. Volume to draw (ml) = Dose_mcg / Concentration
   * 6. Syringe Units to draw = Volume_to_draw_ml * (Syringe_Units / Syringe_Volume_ml)
   *
   * For U-100: (Syringe_Units / Syringe_Volume_ml) is usually 100.
   */
  const unitsToDraw = useMemo(() => {
    const concentrationMcgPerMl = (vialQty * 1000) / waterQty;
    const drawVolumeMl = doseMcg / concentrationMcgPerMl;
    const unitsPerMl = selectedSyringe.units / selectedSyringe.volumeMl;
    return drawVolumeMl * unitsPerMl;
  }, [selectedSyringe, vialQty, waterQty, doseMcg]);

  return (
    <div className="min-h-screen py-12 px-4 flex flex-col items-center">
      <div className="w-full max-w-6xl">
        <header className="text-center mb-12 pt-20">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#3a1c4a] tracking-tight uppercase">
            Peptide Calculator
          </h1>
          <div className="w-20 h-1 bg-gray-200 mx-auto mt-4 rounded-full"></div>
        </header>

        <main className="bg-white rounded-3xl  shadow-gray-200/50 p-6 md:p-10 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column: Syringe Selection */}
            <div className="space-y-6">
              <h3 className="font-semibold text-gray-800 text-lg mb-4">What is the total volume of your syringe?</h3>
              {SYRINGES.map((syringe) => (
                <button
                  key={syringe.id}
                  onClick={() => setSelectedSyringe(syringe)}
                  className={`w-full flex items-center  rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
                    selectedSyringe.id === syringe.id
                      ? 'border-sky-400 bg-sky-50'
                      : 'border-gray-100 '
                  }`}
                >
                  <span className="text-lg font-bold  w-16">{syringe.label}</span>
                  <div className="flex-1 px-2">
                    <img
                      src={syringe.imageUrl}
                      alt={syringe.label}
                      className="h-28 w-full object-contain"
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Right Column: Other inputs */}
            <div>
              <SelectorGroup
                label="Select Peptide Vial Quantity"
                options={VIAL_QUANTITIES}
                unit="mg"
                selectedValue={vialQty}
                onSelect={setVialQty}
                icon='/assets/vial.png'
              />

              <div className="border-t border-gray-100 my-8"></div>

              <SelectorGroup
                label="How much bacteriostatic water are you adding?"
                options={WATER_VOLUMES}
                unit="ml"
                selectedValue={waterQty}
                onSelect={setWaterQty}
                icon="https://cdn-icons-png.flaticon.com/512/3105/3105807.png"
              />

              <div className="border-t border-gray-100 my-8"></div>

              <SelectorGroup
                label="How much of the Peptide do you want in each dose?"
                options={DOSE_AMOUNTS}
                unit="mcg"
                selectedValue={doseMcg}
                onSelect={setDoseMcg}
              />
            </div>
          </div>

          {/* Bottom Row: Ruler visualization */}
          <RulerDisplay
            value={unitsToDraw}
            maxValue={selectedSyringe.units}
            dose={doseMcg}
          />

        </main>
        <footer className="mt-8 text-center text-gray-400 text-xs">
          <p>Always consult with a medical professional. This tool is for educational purposes only.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
