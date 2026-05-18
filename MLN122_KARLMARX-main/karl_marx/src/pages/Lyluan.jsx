import React, { useState } from "react";
import Layout from "../components/Layout";
import { ArrowRight, Layers, Shuffle, Globe, Briefcase, Lectern, Landmark } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button, Modal, Collapse } from "antd";

const Card = ({ title, icon: Icon, children }) => (
  <div className="p-5 rounded-xl bg-[#1a1a1a] border border-white/5 hover:border-emerald-500/30 transition-all h-full">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 rounded bg-emerald-500/10 text-emerald-400"><Icon size={20} /></div>
      <h3 className="font-semibold text-slate-100">{title}</h3>
    </div>
    <div className="text-sm text-slate-400 space-y-2">{children}</div>
  </div>
);

const Lyluan = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const items = [
    {
      key: '1',
      label: 'Các tổ chức độc quyền có quy mô tích tụ và tập trung tư bản lớn',
      children:
        <>
          <p>- Trong giai đoạn cạnh tranh tự do, các doanh nghiệp buộc phải mở rộng sản xuất, đầu tư công nghệ, giảm chi phí, tăng quy mô để tồn tại.</p>
          <p>- Quá trình này dẫn đến tích tụ tư bản bên trong mỗi doanh nghiệp (tái đầu tư liên tục) và tập trung tư bản trong toàn ngành kinh tế (sáp nhập, thôn tính, phá sản doanh nghiệp nhỏ).</p>
          <p>- Khi đạt đến mức độ nhất định, một số doanh nghiệp lớn chi phối thị trường.</p>
        </>
      ,
    },
    {
      key: '2',
      label: 'Sức mạnh của các tổ chức độc quyền làm bản tài chính và hệ thống tài chính độc quyền',
      children:
        <>
          <p>- Khi quy mô doanh nghiệp càng lớn, nhu cầu vốn càng cao.</p>
          <p>- Ngân hàng cũng trải qua quá trình tập trung tư bản.</p>
          <p>- Sự hợp nhất lợi ích giữa: ông trùm công nghiệp với giới tài phiệt ngân hàng
          </p>
        </>
    },
    {
      key: '3',
      label: 'Xuất khẩu tư bản trở thành phổ biến',
      children:
        <>
          <p>- Trong nước: thị trường bão hòa, lợi nhuận giảm, cạnh tranh gay gắt.</p>
          <p>- Các tổ chức độc quyền buộc phải tìm lợi nhuận ở những nơi: </p>
          <ul>
            <li>+ Đất rẻ.</li>
            <li>+ Lao động rẻ.</li>
            <li>+ Thuế thấp.</li>
            <li>+ Quy định lỏng lẻo.</li>
          </ul>
        </>
      ,
    },
    {
      key: "4",
      label: "Cạnh tranh để phân chia thị trường thế giới là tất yếu giữa các tập đoàn độc quyền",
      children:
        <>
          <p>- Khi các tập đoàn vượt ra ngoài biên giới quốc gia, họ bắt đầu cạnh tranh ở phạm vi toàn cầu.</p>
          <p>- Để giảm rủi ro, họ ký kết các thỏa thuận:</p>
          <ul>
            <li>
              + Chia thị trường khu vực
            </li>
            <li>
              + Kiểm soát giá quốc tế
            </li>
            <li>
              + Quản lý sản lượng
            </li>
            <li>
              + Hợp tác chuỗi cung ứng
            </li>
          </ul>
        </>

    },
    {
      key: "5",
      label: "Lôi kéo, hoàn thiện các lớp phủ chính vào việc phân định khu vực lãnh thổ đất đai là cách thức để bảo vệ lợi ích độc quyền.",
      children:
        <>
          <p>- Khi các tập đoàn cần:</p>
          {/* <p>- Để giảm rủi ro, họ ký kết các thỏa thuận:</p> */}
          <ul>
            <li>
              + Thị trường tiêu thụ
            </li>
            <li>
              + Khu vực đầu tư
            </li>
            <li>
              + Vùng nguyên liệu chiến lược
            </li>
            <li className="text-black-400 font-bold">
              {"->"} yêu cầu nhà nước tư sản dùng quyền lực chính trị – quân sự – ngoại giao để bảo vệ lợi ích của họ.

            </li>
          </ul>

          <p>- Đây là đặc trưng cao nhất của chủ nghĩa tư bản độc quyền → dẫn tới chủ nghĩa đế quốc.</p>

          <p>- Biểu hiện hiện đại</p>
          <ul>
            <li>
              + Mỹ bảo hộ các tập đoàn công nghệ (Google, Boeing…).
            </li>
            <li>
              + Trung Quốc hỗ trợ “Vành đai – Con đường” để mở rộng ảnh hưởng kinh tế.
            </li>
            <li>
              + Nga sử dụng năng lượng (dầu khí) làm công cụ địa chính trị.
            </li>
          </ul>

          <p>- Tác động tạo ra: </p>
          <ul>
            <li>
              + Chiến tranh thương mại
            </li>
            <li>
              + Cạnh tranh khu vực
            </li>
            <li>
              + Căng thẳng địa chính trị
            </li>
          </ul>
          <p>- Là nguyên nhân sâu xa của nhiều xung đột toàn cầu.
          </p>

          <p>- 5 đặc điểm kinh tế này cho thấy:
          </p>
          <ul>
            <li>
              + Tính tất yếu của sự hình thành độc quyền trong chủ nghĩa tư bản.
            </li>
            <li>
              + Sự chi phối toàn diện của các tập đoàn lớn đối với nền kinh tế, xã hội và chính trị.
            </li>
            <li>
              + Mối quan hệ mật thiết giữa nhà nước và các tổ chức độc quyền, chuẩn bị cho sự ra đời của <b>Chủ nghĩa tư bản độc quyền nhà nước.</b>
            </li>
          </ul>
        </>

    }
  ];
  return (
    <>
      <Layout>
        <div className="space-y-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">Lý luận về cạnh tranh và độc quyền trong kinh tế thị trường</h2>
          </div>

          {/* 2.1 Process Flow */}
          <section>
            <h3 className="text-xl font-semibold text-emerald-400 mb-6 border-l-4 border-emerald-500 pl-3">2.1. Quy luật hình thành</h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-center md:text-left">
                <span className="text-white font-bold block">Cạnh tranh tự do</span>
                <span className="text-xs text-slate-500">Giai đoạn cổ điển</span>
              </div>
              <ArrowRight className="rotate-90 md:rotate-0 text-emerald-500" />
              <div className="text-center">
                <span className="text-white font-bold block">Sự tập trung và tích tụ tư bản & Tập trung</span>
                <span className="text-xs text-slate-500">Tư bản lớn nuốt chửng tư bản nhỏ</span>
              </div>
              <ArrowRight className="rotate-90 md:rotate-0 text-emerald-500" />
              <div className="text-center md:text-right">
                <span className="text-emerald-400 font-bold block text-lg"> Độc quyền tư bản</span>
                <span className="text-xs text-slate-500">Chi phối thị trường, giá cả,...</span>
              </div>
            </div>
          </section>

          {/* 2.2 Grid Cards */}
          <section>
            <h3 className="text-xl font-semibold text-emerald-400 mb-6 border-l-4 border-emerald-500 pl-3">2.2. Các loại cạnh tranh khi có độc quyền</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <Card title="Cạnh tranh giữa độc quyền với doanh nghiệp ngoài độc quyền" icon={Layers}>
                <p>• Chiếm lĩnh nguyên liệu đầu vào.</p>
                <p>• Độc quyền vận tải.</p>
                <p>• Độc quyền tín dụng.</p>
                <p>• Thâu tóm kênh phân phối.</p>
                <p><b>{"->"} Buộc doanh nghiệp nhỏ phải chịu chi phí cao, thua lỗ và phá sản.</b></p>
                <p className="font-semibold text-emerald-400">
                  Mục tiêu: Loại bỏ đối thủ yếu thế ra khỏi thị trường.
                </p>
              </Card>
              <Card title="Cạnh tranh giữa các tổ chức độc quyền với nhau" icon={Shuffle}>
                <p>• Cạnh tranh các độc quyền cùng ngành.</p>
                <p>• Cạnh tranh các độc quyền khác ngành có liên quan đến nguồn lực đầu vào.</p>
                <h1 className="text-sm font-bold text-emerald-400">
                  Hình thức kết thúc phổ biến:
                </h1>
                <p>• Thỏa hiệp độc quyền.</p>
                <p>• Sát nhập.</p>
                <p>• Một bên bị triệt tiêu.</p>
              </Card>
              <Card title="Cạnh tranh trong nội bộ các tổ chức độc quyền" icon={Briefcase}>
                <p>• Cạnh tranh tỷ lệ cổ phần.</p>
                <p>• Cạnh tranh vị trí chi phối.</p>
                <p className="font-semibold text-emerald-400">
                  Mục tiêu: Giành quyền kiểm soát lợi ích trong hệ thống độc quyền.
                </p>
                <div className="flex justify-end">
                  <Button type="primary" onClick={showModal}>Xem kết luận <ArrowRight size={16} /></Button>
                </div>
              </Card>
            </div>
          </section>

          {/* 2.3 Đặc điểm kinh tế của chủ nghĩa tư bản độc quyền theo Lênin */}
          <section>
            <h3 className="text-xl font-semibold text-emerald-400 mb-6 border-l-4 border-emerald-500 pl-3">2.3. Đặc điểm kinh tế của chủ nghĩa tư bản độc quyền theo Lênin</h3>
            <div>

              <Collapse items={items.map(item => (
                {
                  ...item,
                  label: <span className="text-white font-semibold">{item.label}</span>,
                }

              ))} defaultActiveKey={['1']}>
              </Collapse>

            </div>
          </section>

          {/* 2.4 NGUYÊN NHÂN HÌNH THÀNH CNTB ĐỘC QUYỀN NHÀ NƯỚC */}
          <section>
            <h3 className="text-xl font-semibold text-emerald-400 mb-6 border-l-4 border-emerald-500 pl-3">2.4. Nguyên nhân hình thành chủ nghĩa tư bản độc quyền nhà nước</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Card title="Mâu thuẫn nội tại" icon={Landmark}>
                <p>• Sản xuất mang tính xã hội hóa cao.</p>
                <p>• Chiếm hữu mang tính tư nhân.</p>
              </Card>
              <Card title="Sự thống trị của tư bản tài chính" icon={Briefcase}>
                <p>• Độc quyền không chỉ thao túng thị trường, mà gây sức ép chính trị.</p>
              </Card>
              <Card title="Nhu cầu ổn định xã hội" icon={Layers}>
                <p>• Thất nghiệp, phá sản hàng loạt .</p>
                <p className="text-emerald-400 font-bold">{"->"} Nguy cơ bất ổn xã hội.</p>
              </Card>
              <Card title="Đấu tranh giai cấp" icon={Lectern}>
                <p>• Nhà nước phải can thiệp để “xoa dịu mâu thuẫn xã hội”.</p>

              </Card>
            </div>
          </section>





          {/* 2.5 State Monopoly */}
          <section>
            <h3 className="text-xl font-semibold text-emerald-400 mb-6 border-l-4 border-emerald-500 pl-3">2.5. Chủ nghĩa tư bản độc quyền nhà nước</h3>
            <div className="bg-gradient-to-r from-emerald-900/20 to-slate-900/40 p-6 rounded-xl border border-emerald-500/20 flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-1">
                <h4 className="text-lg font-bold text-white mb-2">Sự xuất hiện của hình thức mới:</h4>
                <p className="text-sm text-slate-300 mb-4">
                  Sự kết hợp giữa <span className="text-emerald-400 font-bold">Sức mạnh Kinh tế (Độc quyền)</span> + <span className="text-emerald-400 font-bold">Quyền lực Chính trị (Nhà nước)</span>.
                </p>
                <ul className="text-sm text-slate-400 space-y-1 list-disc ml-4">
                  <li>Nhà nước tham gia trực tiếp vào nền kinh tế (trợ cấp, cứu trợ, bảo lãnh tín dụng, nắm cổ phần).</li>
                  <li>Xây dựng chính sách pháp luật có lợi cho tư bản độc quyền.</li>
                  <li>Bảo vệ và mở rộng lợi nhuận của các tập đoàn lớn.</li>
                  <li>Hợp nhất lợi ích của nhà nước với lợi ích của tư bản độc quyền dưới danh nghĩa “lợi ích quốc gia”.</li>
                </ul>
              </div>
              {/* <div className="p-4 bg-black/40 rounded-lg border border-white/5 min-w-[200px] text-center">
                <Globe className="mx-auto mb-2 text-emerald-500" />
                <span className="text-xs font-mono text-emerald-300">Nhà nước phục vụ ai?</span>
            </div> */}
            </div>
          </section>

          <div className="flex justify-end pt-8">
            <button onClick={() => navigate('/vandung')} className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors">
              Tiếp tục: Vận dụng <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </Layout>

      <Modal
        title="Kết luận"
        // closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Xác nhận"
        cancelText="Hủy"
      >
        Độc quyền sinh ra từ cạnh tranh tự do nhưng không thủ tiêu cạnh tranh mà làm cho cạnh tranh trở nên tàn khốc và bất bình đẳng hơn.
      </Modal>
    </>
  );
};

export default Lyluan;