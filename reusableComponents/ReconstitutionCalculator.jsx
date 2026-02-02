"use client"
import React, { useState } from 'react';

const ReconstitutionCalculator= () => {
  const [vialAmount, setVialAmount] = useState('');
  const [dosage, setDosage] = useState('');
  const [unit, setUnit] = useState('mcg');
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const v = parseFloat(vialAmount);
    const d = parseFloat(dosage);

    if (!v || !d || isNaN(v) || isNaN(d)) {
      setResult(null);
      return;
    }

    // Convert everything to mcg for calculation
    const totalPeptideMcg = v * 1000;
    const desiredDoseMcg = unit === 'mg' ? d * 1000 : d;

    if (desiredDoseMcg <= 0) return;

    // Calculate number of doses available in the vial
    const numberOfDoses = totalPeptideMcg / desiredDoseMcg;

    // We assume a standard, comfortable injection volume of 0.1mL (10 units on a U-100 syringe)
    // This is the industry standard default for peptide calculators to ensure ease of measurement.
    const injectionVolume = 0.1; 

    // Calculate total water needed to make 0.1mL contain the desired dose
    // Total Water = Number of Doses * Injection Volume per Dose
    let waterNeeded = numberOfDoses * injectionVolume;

    // Round to 2 decimal places for display
    waterNeeded = Math.round(waterNeeded * 100) / 100;

    setResult({
      water: waterNeeded,
      doses: Math.round(numberOfDoses * 10) / 10
    });
  };

  return (
    <section className="w-full bg-white  py-20 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto bg-white rounded-3xl  overflow-hidden gap-10 flex flex-col lg:flex-row min-h-[600px]">
        
  
        <div className="w-full lg:w-1/2 bg-[#F5F3EB] rounded-2xl relative flex items-center justify-center p-12 overflow-hidden">
           {/* Abstract Background Shapes */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-[#F5F3EB] rounded-full mix-blend-multiply filter blur-3xl opacity-70 transform translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F5F3EB] rounded-full mix-blend-multiply filter blur-3xl opacity-70 transform -translate-x-1/2 translate-y-1/2"></div>
           
           {/* Vials Image Composition */}
           <div className=" ">
              <img 
                src="/assets/reconstitution-calculator.webp" 
                alt="Peptide Vials" 
                className="w-full h-auto  rounded-2xl"
              />
            
           </div>
        </div>

   
        <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col bg-[#F6F6F6] rounded-2xl justify-center">
          
          <div className="mb-10">
            <h2 className="text-2xl md:text-5xl font-normal text-gray-900 mb-4">
              Reconstitution <br/> Calculator
            </h2>
            <p className="text-[#303030] text-lg font-medium leading-relaxed">
              Enter the details below to calculate how much bacteriostatic water is needed 
              to reconstitute the peptide for a standard 0.1mL (10 unit) injection.
            </p>
          </div>

          <div className="space-y-8">
            
            {/* Input: Peptide Amount */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Amount of Peptide in Vial (mg):
              </label>
              <input 
                type="number" 
                placeholder="Enter mg"
                value={vialAmount}
                onChange={(e) => setVialAmount(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-6 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all"
              />
            </div>

            {/* Row: Dosage + Unit Toggle */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Desired Dosage:
                </label>
                <input 
                  type="number" 
                  placeholder="Enter dosage"
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-6 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                 <label className="block text-sm font-medium text-gray-700">
                  Dosage Unit:
                </label>
                <div className="w-full bg-white border border-gray-100 rounded-full p-1.5 flex relative  h-[58px]">
                  {/* Sliding Background Pill */}
                  <div 
                    className={`absolute top-1.5 bottom-1.5 w-[calc(50%-0.375rem)] bg-[#0f3460] rounded-full  hover:cursor-pointer transition-all duration-300 ease-in-out ${
                        unit === 'mcg' ? 'left-1.5' : 'left-1/2'
                    }`}
                  />
                  
                  {/* Buttons */}
                  <button 
                    onClick={() => setUnit('mcg')}
                    className={`flex-1 relative z-10 rounded-lg text-sm font-bold transition-colors duration-300 ${unit === 'mcg' ? 'text-white' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    mcg
                  </button>
                  <button 
                    onClick={() => setUnit('mg')}
                    className={`flex-1 relative z-10 rounded-lg text-sm font-bold transition-colors duration-300 ${unit === 'mg' ? 'text-white' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    mg
                  </button>
                </div>
              </div>

            </div>

            {/* Result Display */}
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${result ? 'max-h-48 opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                <div className="bg-cyan-50 border border-cyan-100 rounded-xl p-6">
                    <p className="text-cyan-900 text-lg font-medium">
                        Add <span className="font-bold text-2xl">{result?.water} mL</span> of bacteriostatic water.
                    </p>
                    <p className="text-cyan-700 text-sm mt-2">
                        This will provide <strong>{result?.doses} doses</strong> of {dosage}{unit}. <br/>
                        Draw to the <strong>10 unit mark (0.1mL)</strong> on your syringe for each dose.
                    </p>
                </div>
            </div>

            {/* Action Button */}
            <button 
              onClick={handleCalculate}
              className="w-full bg-black text-white rounded-full py-4 text-sm font-bold tracking-widest uppercase hover:bg-gray-800 transition-colors shadow-lg mt-4"
            >
              Enter Dosage
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ReconstitutionCalculator;