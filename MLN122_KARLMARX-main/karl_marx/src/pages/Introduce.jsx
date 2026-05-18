import React from "react";

const Introduce = () => {
    return (
        <div className="flex justify-center items-center min-h-[60vh] bg-gradient-to-br from-emerald-900/80 via-slate-900/90 to-black px-4 py-10">
            <div className="max-w-2xl w-full bg-slate-800/70 rounded-2xl shadow-2xl p-8 border border-emerald-600/30">
                <h1 className="text-2xl md:text-3xl font-extrabold text-emerald-300 mb-6 text-center tracking-tight drop-shadow-lg">
                    Vì sao Chính phủ Hàn Quốc ân xá cho các nhà tài phiệt trong thời kỳ khủng hoảng kinh tế?
                </h1>
                <p className="text-base md:text-lg text-slate-100 leading-relaxed bg-slate-900/60 rounded-xl px-5 py-4 border-l-4 border-emerald-400 italic drop-shadow-md">
                    C.Mác và Ph.Ăngghen đã dự báo rằng: <span className="text-emerald-200 font-semibold">tự do cạnh tranh</span> sẽ dẫn đến tích tụ và tập trung sản xuất, tích tụ và tập trung sản xuất phát triển đến một mức độ nào đó sẽ dẫn đến <span className="text-emerald-300 font-semibold">độc quyền</span>.
                </p>
            </div>
        </div>
    );
};  

export default Introduce;