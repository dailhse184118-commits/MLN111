import React from "react";
import Layout from "../components/Layout";
import { Building2, Landmark, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Collapse } from 'antd';
const StatItem = ({ label, value }) => (
    <div className="text-center p-4 bg-white/5 rounded-lg border border-white/5">
        <div className="text-2xl font-bold text-emerald-400">{value}</div>
        <div className="text-xs text-slate-500 uppercase mt-1">{label}</div>
    </div>
)

const items = [
    {
        key: '1',
        label: 'Bảo vệ lực lượng sản xuất trọng yếu',
        children:
            <>
                <p>- Các lãnh đạo tài phiệt là người kiểm soát những khối tư bản khổng lồ và chuỗi sản xuất toàn cầu. Khi họ bị giam giữ:</p>
                <ul>
                    <li>+ Quyết định đầu tư bị đình trệ.</li>
                    <li>+ Doanh nghiệp mất niềm tin thị trường.</li>
                    <li>+ Hoạt động sản xuất – xuất khẩu bị ảnh hưởng.</li>
                    <li>+ Ân xá giúp khôi phục nhanh khả năng điều hành, tránh “tắc nghẽn” tư bản trong bối cảnh khủng hoảng.</li>
                </ul>
            </>


        ,
    },
    {
        key: '2',
        label: 'Phục vụ ổn định kinh tế vĩ mô',
        children:
        <>
            <p>- Nhà nước coi sự tồn tại khỏe mạnh của các tập đoàn độc quyền là điều kiện sống còn của nền kinh tế quốc dân. Do đó:</p>
            <ul>
                <li>+ Nhà nước chấp nhận thỏa hiệp với sai phạm cá nhân để đổi lấy sự ổn định hệ thống.
                </li>
                <li>+ Lợi ích của nền kinh tế được đồng nhất với lợi ích của các chaebol.</li>
            </ul>
        </>


    ,
    },
    {
        key: '3',
        label: 'Cụ thể hóa mối liên minh nhà nước – tư bản độc quyền',
        children:
            <>
                <p>- Quyết định ân xá cho thấy:</p>
                <ul>
                    <li>+ Nhà nước tư sản không đứng trên các giai cấp, mà gắn chặt với lợi ích của tư bản độc quyền thống trị.</li>
                </ul>
                <p>- Chính phủ Hàn Quốc – dưới hình thức pháp lý – sử dụng quyền lực nhà nước để bảo vệ tầng lớp tư bản đầu sỏ khi cần thiết.</p>
            </>


        ,
    },
];
const Vandung = () => {
    const navigate = useNavigate();
    return (
        <Layout>
            <div className="max-w-5xl mx-auto space-y-12">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-white mb-2">Vận dụng vào trường hợp Hàn Quốc</h2>
                </div>

                {/* 3.1 Chaebol Power */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Building2 className="text-emerald-500" />
                        <h3 className="text-xl font-bold text-slate-100">3.1. Vai trò của các tập đoàn tài phiệt (Chaebol)</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <StatItem label="Kinh tế" value="Trụ cột" />
                        <StatItem label="Xuất khẩu" value="Chủ chốt" />
                        <StatItem label="Công nghệ" value="Dẫn đầu" />
                        <StatItem label="Quyền lực" value="Chi phối" />
                    </div>
                    <p className="text-sm text-slate-400 text-center italic">
                        "Toàn bộ nền kinh tế Hàn Quốc bị tác động"
                    </p>
                </section>

                {/* 3.2 Why Amnesty */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Landmark className="text-emerald-500" />
                        <h3 className="text-xl font-bold text-slate-100">3.2. Vì sao chính phủ phải ân xá các tài phiệt?</h3>
                    </div>

                    <div>
                        {/* {[
                            { title: "Bảo vệ Lực lượng sản xuất", desc: "Không thể để vốn đầu tư và chuỗi cung ứng bị tắc nghẽn khi lãnh đạo ngồi tù." },
                            { title: "Phục vụ ổn định kinh tế vĩ mô", desc: "Điều kiện sống còn của nền kinh tế quốc dân." },
                            { title: "Cụ thể hóa mối liên minh nhà nước và tư bản độc quyền", desc: "Nhà nước tư sản không đứng trên các giai cấp, mà gắn chặt với lợi ích của tư bản độc quyền thống trị." }
                        ].map((item, idx) => (
                            <div key={idx} className="p-6 rounded-xl bg-[#151515] border-l-4 border-emerald-600 hover:bg-[#1a1a1a] transition-colors">
                                <h4 className="font-bold text-emerald-100 mb-2">{item.title}</h4>
                                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                            </div>
                        ))} */}
                        <div className="p-6 max-w-7xl rounded-xl bg-[#151515] border-l-4 border-emerald-600 hover:bg-[#1a1a1a] transition-colors">
                            <Collapse items={items.map(item => ({
                                ...item,
                                label: <span className="text-white">{item.label}</span>,
                                
                            }))} defaultActiveKey={1}/>
                        </div>
                    </div>
                </section>

                <div className="flex justify-end pt-8">
                    <button onClick={() => navigate('/tacdong')} className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors">
                        Tiếp tục: Tác động <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </Layout>
    );
};

export default Vandung;