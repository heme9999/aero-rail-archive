import React, { useState } from 'react';
import { X, Upload, ExternalLink } from 'lucide-react';
import { useDialog } from '../lib/useDialog';

const ISSUES_URL = 'https://github.com/heme9999/aero-rail-archive/issues/new';

interface SubmitModalProps {
  onClose: () => void;
}

export const SubmitModal: React.FC<SubmitModalProps> = ({ onClose }) => {
  const dialogRef = useDialog(onClose);
  const [draftUrl, setDraftUrl] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    type: 'vehicle_photo',
    category: 'aviation',
    title: '',
    registrationOrCode: '',
    location: '',
    author: '',
    scaleModelBrand: '',
    scaleModelSku: '',
  });

  // 站点没有后台，投稿通过 GitHub Issue 草稿完成，由投稿人在 GitHub 上确认提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isModel = formData.type === 'model_record';
    const lines = [
      ['投稿类型 / Type', isModel ? '实体模型资料 / Scale Model' : '真实涂装实拍 / Livery Photo'],
      ['分类 / Category', formData.category === 'aviation' ? '航空 / Aviation' : '铁道 / Railway'],
      ['机型/车型 / Model', formData.title],
      ...(isModel
        ? [
            ['模型厂牌 / Brand', formData.scaleModelBrand],
            ['模型货号 / SKU', formData.scaleModelSku],
          ]
        : [
            ['机号/车组编号 / Registration', formData.registrationOrCode],
            ['拍摄地点 / Location', formData.location],
          ]),
      ['贡献者 / Contributor', formData.author],
    ].map(([label, value]) => `- **${label}**: ${value || '-'}`);
    const hint = isModel
      ? '（请在此补充模型照片或资料来源）'
      : '（请把照片拖放到此处，并注明拍摄者与授权方式）';
    const url = `${ISSUES_URL}?${new URLSearchParams({
      title: `[投稿] ${formData.title}`,
      body: `${lines.join('\n')}\n\n${hint}`,
    })}`;
    window.open(url, '_blank', 'noopener');
    setDraftUrl(url);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-backdrop-enter">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-dialog-title"
        tabIndex={-1}
        className="outline-none relative w-full max-w-lg max-h-full overflow-y-auto bg-slate-900 craft-border rounded-2xl shadow-2xl p-6 sm:p-7 animate-modal-enter"
      >
        <button
          onClick={onClose}
          className="btn-press absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-white/[0.08] active:scale-95 cursor-pointer"
          aria-label="关闭"
        >
          <X className="w-4 h-4" />
        </button>

        {draftUrl ? (
          <div className="py-8 text-center space-y-3">
            <ExternalLink className="w-10 h-10 text-sky-400 mx-auto" aria-hidden="true" />
            <h2 id="submit-dialog-title" className="text-lg font-bold text-white">
              还差一步 / One more step
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              投稿草稿已在新标签页的 GitHub 中生成，请在那里上传照片并点击提交（需要 GitHub 账号）。
            </p>
            <a
              href={draftUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-block px-4 py-2.5 rounded-xl text-sm font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400"
            >
              没有弹出？点此打开草稿 / Open draft
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <h2 id="submit-dialog-title" className="pr-10 text-base font-bold text-white flex items-center space-x-2">
                <Upload className="w-4 h-4 text-sky-400" />
                <span>爱好者投稿与模玩登记 / Spotter & Collector Submission</span>
              </h2>
              <p className="text-slate-400 font-mono mt-0.5">
                填写后会生成一份 GitHub 投稿草稿，由您在 GitHub 上附图并确认提交
              </p>
            </div>

            {/* Submission Type */}
            <div>
              <div id="submit-type" className="block text-slate-300 font-medium mb-1.5">
                投稿类型 / Submission Type
              </div>
              <div role="group" aria-labelledby="submit-type" className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={formData.type === 'vehicle_photo'}
                  onClick={() => setFormData({ ...formData, type: 'vehicle_photo' })}
                  className={`btn-press py-2 px-3 rounded-xl border text-center font-medium transition-colors select-none active:scale-95 cursor-pointer ${
                    formData.type === 'vehicle_photo'
                      ? 'bg-sky-950 text-sky-300 border-sky-500/50 font-bold shadow-md shadow-sky-950/40'
                      : 'bg-slate-800/80 text-slate-300 border-white/[0.08] hover:border-white/[0.2]'
                  }`}
                >
                  📸 真实涂装实拍 / Livery Photo
                </button>
                <button
                  type="button"
                  aria-pressed={formData.type === 'model_record'}
                  onClick={() => setFormData({ ...formData, type: 'model_record' })}
                  className={`btn-press py-2 px-3 rounded-xl border text-center font-medium transition-colors select-none active:scale-95 cursor-pointer ${
                    formData.type === 'model_record'
                      ? 'bg-purple-950 text-purple-300 border-purple-500/50 font-bold shadow-md shadow-purple-950/40'
                      : 'bg-slate-800/80 text-slate-300 border-white/[0.08] hover:border-white/[0.2]'
                  }`}
                >
                  📦 实体模型资料 / Scale Model
                </button>
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="submit-category" className="block text-slate-300 font-medium mb-1">
                分类 / Category
              </label>
              <select
                id="submit-category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-slate-900/80 text-slate-200 border border-white/[0.08] hover:border-white/[0.2] focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30 rounded-xl p-2.5 transition-colors cursor-pointer"
              >
                <option value="aviation">✈️ 航空民航 / Aviation</option>
                <option value="railway">🚄 铁道机车车辆 / Railway</option>
              </select>
            </div>

            {/* Title / Vehicle model */}
            <div>
              <label htmlFor="submit-title" className="block text-slate-300 font-medium mb-1">
                载具机型/车型 / Model Name
              </label>
              <input
                id="submit-title"
                type="text"
                required
                placeholder="例如：波音 787-9 / CR400AF-Z / 新干线 N700S"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-slate-900/80 text-slate-200 border border-white/[0.08] hover:border-white/[0.2] focus:border-sky-500/80 focus:ring-1 focus:ring-sky-500/30 rounded-xl p-2.5 transition-colors"
              />
            </div>

            {formData.type === 'model_record' ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="submit-brand" className="block text-slate-300 font-medium mb-1">
                    模型厂牌 / Brand (AV400, KATO...)
                  </label>
                  <input
                    id="submit-brand"
                type="text"
                    required
                    placeholder="如: Aviation400, TOMIX"
                    value={formData.scaleModelBrand}
                    onChange={(e) => setFormData({ ...formData, scaleModelBrand: e.target.value })}
                    className="w-full bg-slate-900/80 text-slate-200 border border-white/[0.08] hover:border-white/[0.2] focus:border-sky-500/80 focus:ring-1 focus:ring-sky-500/30 rounded-xl p-2 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="submit-sku" className="block text-slate-300 font-medium mb-1">
                    模型货号 / SKU Code
                  </label>
                  <input
                    id="submit-sku"
                type="text"
                    required
                    placeholder="如: AV4018 / 10-1784"
                    value={formData.scaleModelSku}
                    onChange={(e) => setFormData({ ...formData, scaleModelSku: e.target.value })}
                    className="w-full bg-slate-900/80 text-slate-200 border border-white/[0.08] hover:border-white/[0.2] focus:border-sky-500/80 focus:ring-1 focus:ring-sky-500/30 rounded-xl p-2 transition-colors font-mono"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="submit-registration" className="block text-slate-300 font-medium mb-1">
                    机号 / 车组编号 Registration
                  </label>
                  <input
                    id="submit-registration"
                type="text"
                    placeholder="如: B-2047, CR400BF-0503"
                    value={formData.registrationOrCode}
                    onChange={(e) => setFormData({ ...formData, registrationOrCode: e.target.value })}
                    className="w-full bg-slate-900/80 text-slate-200 border border-white/[0.08] hover:border-white/[0.2] focus:border-sky-500/80 focus:ring-1 focus:ring-sky-500/30 rounded-xl p-2 transition-colors font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="submit-location" className="block text-slate-300 font-medium mb-1">
                    拍摄地点 / Airport / Station
                  </label>
                  <input
                    id="submit-location"
                type="text"
                    placeholder="如: 北京首都 PEK / 东京站"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-slate-900/80 text-slate-200 border border-white/[0.08] hover:border-white/[0.2] focus:border-sky-500/80 focus:ring-1 focus:ring-sky-500/30 rounded-xl p-2 transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="submit-author" className="block text-slate-300 font-medium mb-1">
                贡献者昵称 / Spotter Nickname
              </label>
              <input
                id="submit-author"
                type="text"
                required
                placeholder="您的飞友/铁友签名"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full bg-slate-900/80 text-slate-200 border border-white/[0.08] hover:border-white/[0.2] focus:border-sky-500/80 focus:ring-1 focus:ring-sky-500/30 rounded-xl p-2.5 transition-colors"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="btn-press w-full py-3 rounded-xl font-bold bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-slate-950 shadow-lg shadow-sky-500/20 active:scale-[0.98] transition-transform cursor-pointer"
              >
                前往 GitHub 提交 / Continue on GitHub
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
