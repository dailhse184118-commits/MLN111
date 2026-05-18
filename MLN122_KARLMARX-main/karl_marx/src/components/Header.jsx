import React from "react";
import { DownOutlined } from "@ant-design/icons";
import { Dropdown } from "antd";
import { Link } from "react-router-dom";
// import logo from "../assets/image.png";

const items = [
    {
        key: "1",
        label: "2.1 Từ cạnh tranh tự do đến độc quyền",
    },
    {
        key: "2",
        label: "2.2 Quan hệ cạnh tranh trong trạng thái độc quyền",
        children: [
            {
                key: "2-1",
                label: "Cạnh tranh giữa độc quyền với doanh nghiệp ngoài độc quyền",
            },
            {
                key: "2-2",
                label: "Cạnh tranh giữa các tổ chức độc quyền với nhau",
            },
            {
                key: "2-3",
                label: "Cạnh tranh trong nội bộ các tổ chức độc quyền",
            },
        ],
    },
    {
        key: "3",
        label: "2.3 Đặc điểm kinh tế của chủ nghĩa tư bản độc quyền theo Lênin",
    },
    {
        key: "4",
        label: "2.4 Nguyên nhân hình thành chủ nghĩa tư bản độc quyền nhà nước",
    },
    {
        key: "5",
        label: "2.5 Chủ nghĩa tư bản độc quyền nhà nước",
    },
];

const items_vandung = [
    {
        key: "6",
        label: "3.1 Vai trò của các tập đoàn tài phiệt (Chaebol)",
    },
    {
        key: "7",
        label: "3.2 Vì sao chính phủ phải ân xá các tài phiệt?",
    },
];

const items_tacdong = [
    {
        key: "8",
        label: "4.1. Tác động tích cực",
    },
    {
        key: "9",
        label: "4.2. Tác động tiêu cực",
    },
];

const Header = () => {
    return (
        <div className="flex flex-col">
            <header className="sticky top-0 z-50 backdrop-blur-lg border-b border-slate-800/50 px-4 py-3 shadow-lg">
                <div className="mx-auto flex h-16 items-center justify-between max-w-7xl">
                    <div className="flex items-center gap-3">
                        <div>
                            <Link to="/">
                                <img src={logo} alt="logo" className="w-30 h-20" />
                            </Link>
                        </div>
                        <nav className="hidden md:flex gap-2 ml-8">

                            <Link
                                to=""
                                className="px-4 py-2 rounded-lg transition-all duration-200  text-sm font-medium hover:text-black hover:shadow-md"
                            >
                                Vấn đề
                            </Link>
                            <Dropdown menu={{ items }} placement="bottomLeft" trigger={['hover']}>
                                <Link
                                    to="/lyluan"
                                    onClick={e => e.preventDefault()}
                                    className="flex items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200   text-sm font-medium hover:text-black hover:shadow-md"
                                >
                                    Lý luận
                                    <DownOutlined className="text-xs w-2 transition-transform duration-200 group-hover:-rotate-180" />
                                </Link>
                            </Dropdown>
                            <Dropdown menu={{ items: items_vandung }} placement="bottomLeft" trigger={['hover']}>
                                <a
                                    href="#"
                                    onClick={e => e.preventDefault()}
                                    className="flex items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200   text-sm font-medium hover:text-black hover:shadow-md"
                                >
                                    Vận dụng
                                    <DownOutlined className="text-xs w-2 transition-transform duration-200 group-hover:-rotate-180" />
                                </a>
                            </Dropdown>
                            <Dropdown menu={{ items: items_tacdong }} placement="bottomLeft" trigger={['hover']}>
                                <a
                                    href="#"
                                    onClick={e => e.preventDefault()}
                                    className="flex items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200   text-sm font-medium hover:text-black hover:shadow-md"
                                >
                                    Tác động
                                    <DownOutlined className="text-xs w-2 transition-transform duration-200 group-hover:-rotate-180" />
                                </a>
                            </Dropdown>
                            <Link
                                to="/nhanxet"
                                className="px-4 py-2 rounded-lg transition-all duration-200   text-sm font-medium hover:text-black hover:shadow-md"
                            >
                                Nhận xét
                            </Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="hidden rounded-full  px-4 py-2 text-xs font-semibold text-emerald-300 border border-emerald-500/30 md:inline backdrop-blur-sm shadow-lg">
                            Nhóm trình bày: Đại Hoàng Nguyên Giang Hân
                        </span>
                    </div>
                </div>
            </header>

            {/* <header className="sticky top-16 z-40 bg-[#141414]/90 backdrop-blur-lg border-b border-slate-800/50 px-4 py-6 md:px-6 shadow-lg">
                <div className="mx-auto max-w-4xl">
                    <p className="text-lg font-bold uppercase text-emerald-400 mb-2 tracking-wide">
                        Câu hỏi: Vì sao Chính phủ Hàn Quốc ân xá cho các nhà tài phiệt trong thời kỳ khủng hoảng kinh tế?
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed italic bg-slate-800/30 p-4 rounded-lg border-l-4 border-emerald-500">
                        C.Mác và Ph.Ăngghen đã dự báo rằng: tự do cạnh tranh sẽ dẫn đến tích tụ và tập trung sản xuất, tích tụ và tập trung sản xuất phát triển đến một mức độ nào đó sẽ dẫn đến độc quyền.
                    </p>
                </div>
            </header> */}




        </div>
    );
};

export default Header;