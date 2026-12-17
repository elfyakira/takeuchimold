"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ContactBanner from "@/components/ContactBanner";
import { FadeInUp, StaggerContainer, HeroBackground } from "@/components/animations";

const cultureItems = [
  {
    num: "01",
    title: "技術を学ぶことを楽しめる方",
    body: "金型製作には、精密さ・探求心・継続した学びが欠かせません。「知らないことを知るのが好き」「手を動かしながら成長したい」そんな方が、当社で大きく活躍できます。",
    icon: "/images/culture-icon-01.png",
  },
  {
    num: "02",
    title: "誠実にものづくりと向き合える方",
    body: "金型は、お客様の製品品質を左右する\u201C原点\u201Dです。任された工程に責任を持ち、丁寧に、正確に取り組める姿勢を大切にしています。",
    icon: "/images/culture-icon-02.png",
  },
  {
    num: "03",
    title: "チームで成果をつくることを大切にできる方",
    body: "当社の仕事は、一人の力では完成しません。設計・加工・仕上げ・検査…すべてがつながることで、最高の品質が生まれます。互いを尊重し、協力し合える方を歓迎します。",
    icon: "/images/culture-icon-03.png",
  },
];

type Position = {
  id: string;
  title: string;
  /** 写真が未提供の場合は省略可（「写真準備中」を表示） */
  image?: string;
  /** 画像が4:3でない場合に指定。枠内に全体を収め（object-contain）、余白をこの色で埋める */
  imageBg?: string;
  applyUrl: string;
  employmentType: string;
  salary: string;
  salaryRange: string;
  tags: string[];
  summary: string;
  jobDescription: string[];
  requirements: string[];
  workHours?: string;
  holidays?: string[];
  benefits: string[];
  /**
   * パート募集がある職種のみ指定。詳細モーダルでパート枠を先頭に表示し、
   * その下に「中途採用（正社員）」として本体の項目（salary〜benefits）を表示する。
   */
  partTime?: { items: string[]; jobDescription: string[] };
  incomeExamples?: string[];
  selectionFlow?: string[];
};

const positions: Position[] = [
  {
    id: "operator",
    title: "オペレーター",
    image: "/images/recruit-operator.webp",
    employmentType: "中途採用（正社員）",
    salary: "月給 215,000円〜370,000円",
    salaryRange: "21.5万〜37万円",
    applyUrl: "https://en-gage.net/traliebe0115_saiyo/work_15062647/?via_recruit_page=1",
    tags: ["未経験OK", "学歴不問", "急募"],
    summary: "未経験OK◎モクモク作業で技術が身につく金型オペレータースタッフ！",
    jobDescription: [
      "【ワイヤーカット放電加工機のオペレーター】",
      "ワイヤーカット放電加工機を使用して、プラスチック金型の部品を加工するお仕事です。特別な経験や資格は不要。未経験の方も安心してスタートできます！",
      "【MC工作機械のオペレーター・加工データ作成】",
      "CAMソフトを使ってMCセンターの加工データを作成し、ワークのセット・加工までを担当していただきます。経験者は優遇いたしますが、スキルに応じて丁寧にサポートしますのでご安心ください。",
    ],
    requirements: [
      "学歴不問 / 未経験OK",
      "【ワイヤーカット放電加工機】未経験大歓迎！先輩がやさしく教えるので安心してチャレンジしてください。",
      "【MC工作機械】MC加工オペレーター及び加工データ作成の経験がある方優遇",
    ],
    workHours: "8:00〜16:45（実働7時間45分、休憩12:00〜13:00）",
    holidays: ["週休2日制（会社カレンダーに準ずる）", "GW休暇", "夏季休暇", "年末年始休暇"],
    benefits: [
      "各種社会保険完備（雇用・厚生年金・労災・健康）",
      "交通費支給（5,000〜20,000円）",
      "資格取得支援",
      "仕出し弁当（3割負担）",
      "役職手当（10,000〜50,000円）",
      "家族手当（配偶者：5,000円、子：2,500円※3人まで）",
      "賞与年2回",
    ],
    incomeExamples: [
      "350万円 / 入社1年目・26歳",
      "400万円 / 入社5年目・29歳",
      "500万円 / 入社10年目・33歳",
    ],
    selectionFlow: [
      "「応募する」ボタンよりご応募",
      "採用担当者より、お電話もしくはメールにてご連絡",
      "面接（見学も可能です）",
      "内定 ※最短3日以内の入社が可能",
    ],
  },
  {
    id: "manufacturing",
    title: "金型加工",
    image: "/images/recruit-manufacturing.webp",
    employmentType: "中途採用（正社員）",
    salary: "月給 210,000円〜330,000円",
    salaryRange: "21万〜33万円",
    applyUrl: "https://en-gage.net/traliebe0115_saiyo/work_15183462/?via_recruit_page=1",
    tags: ["未経験OK", "学歴不問", "急募"],
    summary: "50年続く安定企業で成長！選べる金型加工・組立の仕事★",
    jobDescription: [
      "【金型加工スタッフ】",
      "汎用フライス盤・汎用ラジアルボール盤を使い、金型の切削や穴あけなどの加工作業を行います。手を動かしながら確かな技術を身につけ、経験を活かしてさらにスキルアップできるお仕事です！",
      "【金型手仕上組み立て技術者・NC放電加工機オペレーター】",
      "プラスチック金型の仕上げ、すり合わせ、組み立て調整作業や、NC放電加工機のオペレーター業務を担当していただきます。未経験の方も丁寧に指導しますので安心してください。",
    ],
    requirements: [
      "学歴不問 / 未経験OK",
      "【金型手仕上組み立て】未経験大歓迎！先輩がやさしく教えるので安心してチャレンジしてください。",
      "【金型加工スタッフ】金型制作の実務経験、汎用フライス盤および汎用ラジアル盤の操作経験がある方優遇",
    ],
    workHours: "8:00〜16:45（実働7時間45分、休憩12:00〜13:00）",
    holidays: ["週休2日制（会社カレンダーに準ずる）", "GW休暇", "夏季休暇", "年末年始休暇"],
    benefits: [
      "各種社会保険完備（雇用・厚生年金・労災・健康）",
      "交通費支給（5,000〜20,000円）",
      "資格取得支援",
      "仕出し弁当（3割負担）",
      "役職手当（10,000〜50,000円）",
      "家族手当（配偶者：5,000円、子：2,500円※3人まで）",
      "賞与年2回",
    ],
    incomeExamples: [
      "350万円 / 入社1年目・26歳",
      "400万円 / 入社5年目・29歳",
      "500万円 / 入社10年目・33歳",
    ],
    selectionFlow: [
      "「応募する」ボタンよりご応募",
      "採用担当者より、お電話もしくはメールにてご連絡",
      "面接（見学も可能です）",
      "内定 ※最短3日以内の入社が可能",
    ],
  },
  {
    id: "design",
    title: "設計",
    image: "/images/recruit-design.webp",
    employmentType: "中途採用（正社員）",
    salary: "月給 205,000円〜450,000円",
    salaryRange: "20.5万〜45万円",
    applyUrl: "https://en-gage.net/traliebe0115_saiyo/work_15183398/?via_recruit_page=1",
    tags: ["未経験OK", "学歴不問", "急募"],
    summary: "未経験OK！CADで始める金型設計★若手活躍中の安定メーカー！",
    jobDescription: [
      "【設計技術者】",
      "CADパック、CADマイスター、その他CADを用いたプラスチックの金型設計業務をお任せします。",
      "「設計業務」と言うと難しく聞こえるかもしれませんが、未経験でも大歓迎◎ 仲間と一緒に成長しましょう！",
      "希望があればこれまでの経験を活かして、より高度な設計にもチャレンジできます。",
    ],
    requirements: [
      "学歴不問 / 未経験OK",
      "CADパック、CADマイスター、その他CADの経験者優遇",
      "金型経験のない方でも、スキルにあわせて指導が可能です。イチから丁寧にお教えします。",
    ],
    workHours: "8:00〜16:45（実働7時間45分、休憩12:00〜13:00）",
    holidays: ["週休2日制（会社カレンダーに準ずる）", "GW休暇", "夏季休暇", "年末年始休暇"],
    benefits: [
      "各種社会保険完備（雇用・厚生年金・労災・健康）",
      "交通費支給（5,000〜20,000円）",
      "資格取得支援",
      "仕出し弁当（3割負担）",
      "役職手当（10,000〜50,000円）",
      "家族手当（配偶者：5,000円、子：2,500円※3人まで）",
      "賞与年2回",
    ],
    incomeExamples: [
      "350万円 / 入社1年目・26歳",
      "400万円 / 入社5年目・29歳",
      "500万円 / 入社10年目・33歳",
    ],
    selectionFlow: [
      "「応募する」ボタンよりご応募",
      "採用担当者より、お電話もしくはメールにてご連絡",
      "面接（見学も可能です）",
      "内定 ※最短3日以内の入社が可能",
    ],
  },
  {
    id: "injection",
    title: "射出成形オペレーター",
    image: "/images/recruit-injection.png",
    imageBg: "#9ba37b",
    employmentType: "パート / 中途採用（正社員）",
    salary: "月給 205,000円〜330,000円（正社員）",
    salaryRange: "時給2,000円〜3,500円（パート）",
    applyUrl: "/contact#inquiry",
    tags: ["経験者", "学歴不問", "急募"],
    summary: "「射出成形オペレーター」あなたが培ってきた「プラスチック射出成形」の技術と経験を存分に発揮しませんか",
    jobDescription: [
      "【射出成形業務】",
      "自動車のプラスチック内外装部品、運搬用コンテナー、日用品における射出成形業務全般をお任せします。（量産前の金型確認TRY）",
      "・条件出し調整：樹脂特性や金型構造を理解した上での、最適な成形条件のセットアップ。",
      "・射出成形の金型交換段取り",
      "・成形業務のない時は、3tトラックでの近場の搬出・搬入や簡易的な金型作製業務全般の補佐をお願いします",
    ],
    requirements: ["学歴不問 / 射出成形業務経験者"],
    workHours: "8:00〜16:45（実働7時間45分、休憩12:00〜13:00）",
    holidays: ["週休2日制（会社カレンダーに準ずる）", "GW休暇", "夏季休暇", "年末年始休暇"],
    benefits: [
      "各種社会保険完備（雇用・厚生年金・労災・健康）",
      "交通費支給（5,000〜20,000円）",
      "資格取得支援",
      "仕出し弁当（3割負担）",
      "役職手当（10,000〜50,000円）",
      "家族手当（配偶者：5,000円、子：2,500円※3人まで）",
      "賞与年2回",
    ],
    partTime: {
      items: [
        "時給 2,000円〜3,500円",
        "仕事内容：社内射出成形機（東芝170t、450t）を使用して、新作金型、修理、設変金型の確認成形",
        "応募資格：学歴不問 / 射出成形業務経験者",
        "駐車場あり",
        "通勤手当：実費支給（上限あり 月額10,000円）",
        "賃金締切日：固定（月末）",
        "賃金支払日：固定（翌月20日）",
      ],
      jobDescription: [
        "【射出成形業務】",
        "自動車のプラスチック内外装部品、運搬用コンテナー、日用品における射出成形業務全般をお任せします。（量産前の金型確認TRY）",
        "・条件出し調整：樹脂特性や金型構造を理解した上での、最適な成形条件のセットアップ。",
        "・射出成形の金型交換段取り",
      ],
    },
    selectionFlow: [
      "「応募する」ボタンよりご応募",
      "採用担当者より、お電話もしくはメールにてご連絡",
      "面接（見学も可能です）",
      "内定 ※最短3日以内の入社が可能",
    ],
  },
  {
    id: "sales",
    title: "金型営業",
    image: "/images/recruit-sales.png",
    imageBg: "#9ba37b",
    employmentType: "中途採用（正社員）",
    salary: "月給 230,000円〜350,000円",
    salaryRange: "23万〜35万円",
    applyUrl: "/contact#inquiry",
    tags: ["未経験OK", "学歴不問", "急募"],
    summary: "顧客の「つくりたい」をカタチにする技術営業\nあなたの提案が、世の中の製品を生み出す「金型」になる",
    jobDescription: [
      "【金型営業】",
      "プラスチック射出成形金型に関する技術営業を担当します。",
      "お客様への営業活動に加え、金型の構造や製品について当社の設計部と一緒に多角的な視点による質の高い提案を目指し、その内容をもとに見積書・各種資料の作成などを行う仕事です。（TRY立ち会いも行います）",
    ],
    requirements: [
      "学歴不問 / 未経験OK",
      "・普通自動車第一種免許",
      "【歓迎スキル】",
      "・法人営業経験者",
      "・Word、Excel中級程度",
      "・金型営業や製造経験者",
    ],
    workHours: "8:00〜16:45（実働7時間45分、休憩12:00〜13:00）",
    holidays: ["週休2日制（会社カレンダーに準ずる）", "GW休暇", "夏季休暇", "年末年始休暇"],
    benefits: [
      "各種社会保険完備（雇用・厚生年金・労災・健康）",
      "交通費支給（5,000〜20,000円）",
      "資格取得支援",
      "仕出し弁当（3割負担）",
      "役職手当（10,000〜50,000円）",
      "家族手当（配偶者：5,000円、子：2,500円※3人まで）",
      "賞与年2回",
    ],
    incomeExamples: [
      "350万円 / 入社1年目・25歳",
      "400万円 / 入社5年目・28歳",
      "500万円 / 入社10年目・36歳",
    ],
    selectionFlow: [
      "「応募する」ボタンよりご応募",
      "採用担当者より、お電話もしくはメールにてご連絡",
      "面接（見学も可能です）",
      "内定 ※最短3日以内の入社が可能",
    ],
  },
];

function PhotoPlaceholder() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#004888] to-[#003366] text-white/80">
      <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      <span className="text-sm tracking-wider">写真準備中</span>
    </div>
  );
}

function PositionModal({
  position,
  onClose,
}: {
  position: Position;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Modal */}
      <div
        className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white/90 rounded-full text-2xl text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="閉じる"
        >
          ×
        </button>

        {/* Header Image */}
        <div
          className="relative w-full aspect-[4/3]"
          style={position.imageBg ? { backgroundColor: position.imageBg } : undefined}
        >
          {position.image ? (
            <Image
              src={position.image}
              alt={position.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className={position.imageBg ? "object-contain" : "object-cover"}
            />
          ) : (
            <PhotoPlaceholder />
          )}
        </div>

        {/* Content */}
        <div className="p-6 lg:p-8">
          {/* Title */}
          <div className="mb-4">
            <p className="text-gray-500 text-sm mb-1">{position.employmentType}</p>
            <h3 className="text-gray-900 text-2xl lg:text-3xl font-bold">
              {position.title}
            </h3>
          </div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {position.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-[#004888]/10 text-[#004888] text-sm font-medium rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Summary */}
          <p className="text-lg font-bold text-gray-800 mb-6 whitespace-pre-line">{position.summary}</p>

          {/* Part-time (パート募集がある職種のみ、正社員より先に表示) */}
          {position.partTime && (
            <>
              <div className="mb-6">
                <h4 className="text-xl font-bold text-[#004888] mb-3 pb-2 border-b-2 border-[#004888]">
                  パート募集
                </h4>
                <ul className="space-y-2">
                  {position.partTime.items.map((item, i) => (
                    <li key={i} className="text-gray-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mb-10">
                <h4 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-200">
                  仕事内容
                </h4>
                <div className="space-y-3">
                  {position.partTime.jobDescription.map((desc, i) => (
                    <p key={i} className={`text-gray-700 ${desc.startsWith("【") ? "font-bold mt-4" : ""}`}>
                      {desc}
                    </p>
                  ))}
                </div>
              </div>
              <h4 className="text-xl font-bold text-[#004888] mb-4 pb-2 border-b-2 border-[#004888]">
                中途採用（正社員）
              </h4>
            </>
          )}

          {/* Salary */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-600 mb-1">給与</p>
            <p className="text-xl font-bold text-[#004888]">{position.salary}</p>
          </div>

          {/* Job Description */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-200">
              仕事内容
            </h4>
            <div className="space-y-3">
              {position.jobDescription.map((desc, i) => (
                <p key={i} className={`text-gray-700 ${desc.startsWith("【") ? "font-bold mt-4" : ""}`}>
                  {desc}
                </p>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-200">
              応募資格・条件
            </h4>
            <ul className="space-y-2">
              {position.requirements.map((req, i) => (
                <li key={i} className="text-gray-700">
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Work Hours & Holidays */}
          {(position.workHours || position.holidays) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {position.workHours && (
                <div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-200">
                    勤務時間
                  </h4>
                  <p className="text-gray-700">{position.workHours}</p>
                </div>
              )}
              {position.holidays && (
                <div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-200">
                    休日休暇
                  </h4>
                  <ul className="space-y-1">
                    {position.holidays.map((holiday, i) => (
                      <li key={i} className="text-gray-700">
                        {holiday}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Benefits */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-200">
              福利厚生
            </h4>
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              {position.benefits.map((benefit, i) => (
                <li key={i} className="text-gray-700 flex items-start">
                  <span className="text-[#004888] mr-2">◇</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Income Examples */}
          {position.incomeExamples && (
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-200">
              年収例
            </h4>
            <div className="flex flex-wrap gap-4">
              {position.incomeExamples.map((example, i) => (
                <div key={i} className="bg-gray-50 px-4 py-2 rounded">
                  <p className="text-gray-700">{example}</p>
                </div>
              ))}
            </div>
          </div>
          )}

          {/* Selection Flow */}
          {position.selectionFlow && (
          <div className="mb-8">
            <h4 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-200">
              選考フロー
            </h4>
            <div className="flex flex-col gap-2">
              {position.selectionFlow.map((step, i) => (
                <div key={i} className="flex items-start">
                  <span className="flex-shrink-0 w-7 h-7 bg-[#004888] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                    {i + 1}
                  </span>
                  <p className="text-gray-700 pt-0.5">{step}</p>
                </div>
              ))}
            </div>
          </div>
          )}

          {/* Apply Button */}
          <div className="text-center">
            <a
              href={position.applyUrl}
              {...(position.applyUrl.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-block w-full max-w-md py-4 bg-[#004888] text-white text-lg font-bold tracking-wider text-center transition-colors hover:bg-[#003366]"
            >
              この職種に応募する
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RecruitPage() {
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);

  return (
    <main>
      {/* Page Header */}
      <section className="pt-24 lg:pt-28 pb-6 lg:pb-8">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <FadeInUp>
            <p className="text-section-jp text-[#004888]">採用情報</p>
            <h1 className="font-en text-[64px] lg:text-[96px] font-bold text-[#004888] tracking-wider leading-none">
              RECRUIT
            </h1>
          </FadeInUp>
        </div>
      </section>

      {/* Hero Image - Fixed Background */}
      <HeroBackground>
        <section
          className="h-[300px] lg:h-[500px] bg-fixed bg-cover bg-center"
          style={{ backgroundImage: "url('/images/recruit-hero.jpg')" }}
          role="img"
          aria-label="採用イメージ"
        />
      </HeroBackground>

      {/* Culture */}
      <section id="culture" className="bg-[#004888] text-white py-section-y-sp lg:py-section-y">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <FadeInUp>
            <h2 className="font-en text-[64px] lg:text-[96px] font-bold text-white tracking-wider">
              OUR CULTURE
            </h2>
            <p className="text-section-jp text-white mt-1 mb-6">
              求める人物像
            </p>
          </FadeInUp>
          <FadeInUp delay={100}>
            <p className="text-body text-white max-w-3xl leading-relaxed mb-16">
              私たちは、金型づくりを&ldquo;技術の仕事&rdquo;であると同時に、&ldquo;人の姿勢が品質をつくる仕事&rdquo;だと考えています。
              経験の有無よりも、次のような想いを持つ方と一緒に働きたいと思っています。
            </p>
          </FadeInUp>

          <div className="space-y-16">
            {cultureItems.map((item, index) => (
              <FadeInUp key={item.num} delay={index * 100 + 200}>
                <div>
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="font-en text-[48px] lg:text-[64px] font-bold text-white">
                      {item.num}
                    </span>
                    <h3 className="text-[24px] lg:text-[32px] font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <div className="max-w-3xl">
                    <p className="text-body text-white leading-relaxed">
                      {item.body}
                    </p>
                    <div className="flex justify-end mt-6">
                      <Image
                        src={item.icon}
                        alt=""
                        width={100}
                        height={100}
                        className="w-[80px] h-[80px] lg:w-[100px] lg:h-[100px] object-contain"
                      />
                    </div>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Environment */}
      <section id="environment" className="py-section-y-sp lg:py-section-y">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <FadeInUp>
            <div className="text-center mb-12">
              <h2 className="font-en text-[40px] lg:text-[56px] font-bold text-[#004888] tracking-wider">
                ENVIRONMENT
              </h2>
              <p className="text-section-jp text-[#004888] mt-1">働く環境</p>
            </div>
          </FadeInUp>
          <FadeInUp delay={100}>
            <div className="overflow-hidden">
              <Image
                src="/images/recruit-environment.png"
                alt="働く環境"
                width={1200}
                height={600}
                className="w-full h-[300px] lg:h-[500px] object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Requirements - Position Cards */}
      <section id="requirements" className="py-section-y-sp lg:py-section-y bg-[#F9F9F9]">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <FadeInUp>
            <div className="text-center mb-12">
              <h2 className="font-en text-[40px] lg:text-[56px] font-bold text-[#004888] tracking-wider">
                OUTLINE
              </h2>
              <p className="text-section-jp text-[#004888] mt-1">募集職種</p>
            </div>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" staggerDelay={100}>
            {positions.map((position) => (
              <button
                key={position.id}
                onClick={() => setSelectedPosition(position)}
                className="bg-white text-left group hover:shadow-lg transition-shadow duration-300 flex flex-col justify-start"
              >
                {/* Card Image */}
                <div
                  className="relative w-full aspect-[4/3] overflow-hidden"
                  style={position.imageBg ? { backgroundColor: position.imageBg } : undefined}
                >
                  {position.image ? (
                    <Image
                      src={position.image}
                      alt={position.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`${position.imageBg ? "object-contain" : "object-cover"} group-hover:scale-105 transition-transform duration-300`}
                    />
                  ) : (
                    <PhotoPlaceholder />
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {position.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-[#004888]/10 text-[#004888] text-xs font-medium rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {position.title}
                  </h3>

                  {/* Employment Type */}
                  <p className="text-sm text-gray-500 mb-3">
                    {position.employmentType}
                  </p>

                  {/* Salary */}
                  <p className="text-[#004888] font-bold mb-3">
                    {position.salaryRange}
                  </p>

                  {/* Summary */}
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4 whitespace-pre-line">
                    {position.summary}
                  </p>

                  {/* View Detail */}
                  <span className="inline-flex items-center text-[#004888] font-bold text-sm group-hover:underline">
                    詳細を見る
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Entry CTA */}
      <section className="py-10 lg:py-16">
        <FadeInUp>
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              上記以外の職種についてもお気軽にお問い合わせください
            </p>
            <Link
              href="/contact#inquiry"
              className="inline-block w-[300px] h-[60px] leading-[60px] bg-[#004888] text-white text-[20px] font-bold tracking-wider text-center transition-colors hover:bg-[#003366]"
            >
              ENTRY
            </Link>
          </div>
        </FadeInUp>
      </section>

      <ContactBanner />

      {/* Modal */}
      {selectedPosition && (
        <PositionModal
          position={selectedPosition}
          onClose={() => setSelectedPosition(null)}
        />
      )}

      {/* Modal Animation Styles */}
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </main>
  );
}
