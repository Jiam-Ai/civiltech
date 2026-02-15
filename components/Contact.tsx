
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-6">Let's Build the Future Together.</h2>
            <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
              Visit us at our Hill Station headquarters or send us a message for a personalized project quotation.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 bg-orange-600/10 rounded-2xl flex items-center justify-center border border-orange-600/30 group-hover:bg-orange-600 transition-all">
                <svg className="w-6 h-6 text-orange-500 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-1">Our Location</h4>
                <p className="text-xl font-medium">25B Hill Station, Freetown, Sierra Leone</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 bg-orange-600/10 rounded-2xl flex items-center justify-center border border-orange-600/30 group-hover:bg-orange-600 transition-all">
                <svg className="w-6 h-6 text-orange-500 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <div>
                <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-1">Direct Call</h4>
                <p className="text-xl font-medium">+232 (78) 810-810</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 bg-orange-600/10 rounded-2xl flex items-center justify-center border border-orange-600/30 group-hover:bg-orange-600 transition-all">
                <svg className="w-6 h-6 text-orange-500 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-1">Email Inquiry</h4>
                <p className="text-xl font-medium">civiltechsolutions.sl@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 p-8 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/20 blur-3xl rounded-full -mr-16 -mt-16"></div>
          
          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Your Name</label>
                <input type="text" className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-orange-500 transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Phone Number</label>
                <input type="tel" className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-orange-500 transition-all" placeholder="+232 ..." />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Project Type</label>
              <select className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-orange-500 transition-all">
                <option>Residential Building</option>
                <option>Road Construction</option>
                <option>Interior Furnishing</option>
                <option>Renovation</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
              <textarea rows={4} className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-orange-500 transition-all" placeholder="Tell us about your project..."></textarea>
            </div>
            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-5 rounded-xl text-lg transition-all shadow-xl hover:shadow-orange-600/20 active:scale-95">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
