"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"

const contraindications = [
  {
    id: 1,
    title: "ندوب حديثة",
    image: "/images/cicatrices-inflammees.png",
    description:
      "تكون الندوب الحديثة أو الملتهبة هشّة وغير مستقرة. وقد تؤدي عملية الميكروبليدنغ إلى تفاقم الالتهاب، وتأخير الالتئام، والتسبب في مضاعفات معدية.",
    category: "الالتئام",
  },
  {
    id: 2,
    title: "أدوية ثقيلة",
    image: "/images/traitements-medicaux.png",
    description:
      "تؤثر علاجات مثل العلاج الكيميائي ومضادات التخثر والكورتيكوستيرويدات والروكوتان على قدرة البشرة على الالتئام، وقد تتسبب في نزيف مفرط أو ردود فعل غير متوقعة.",
    category: "الأدوية",
  },
  {
    id: 3,
    title: "أمراض جلدية",
    image: "/images/deficits-immunitaires.png",
    description:
      "تُضعف حالات مثل الإكزيما أو الصدفية أو التهاب الجلد حاجز البشرة. وقد يُحفّز الميكروبليدنغ نوبات التهابية ويُضعف ثبات الصبغة.",
    category: "الأمراض الجلدية",
  },
  {
    id: 4,
    title: "اضطرابات العين",
    image: "/images/troubles-oculaires.png",
    description:
      "قد تنتشر التهابات العين أو الالتهابات في منطقة الحاجب أثناء الميكروبليدنغ. ويتطلب القرب من العينين بشرة سليمة تماماً لتجنب أي مضاعفات.",
    category: "طب العيون",
  },
  {
    id: 5,
    title: "داء السكري وأمراض القلب",
    image: "/images/diabete-cardiaque.png",
    description:
      "يُبطئ داء السكري الالتئام بشكل ملحوظ ويزيد من خطر العدوى. كما يمكن أن تتفاقم أمراض القلب بسبب إجهاد العلاج ومخاطر النزيف.",
    category: "الأمراض المزمنة",
  },
  {
    id: 6,
    title: "حساسية تجاه المكونات",
    image: "/images/allergies-composants.png",
    description:
      "قد تؤدي الحساسية تجاه اليود أو النيكل أو اللاتكس أو غيرها من مكونات الصبغات إلى ردود فعل شديدة، وتورّم ملحوظ، وندوب دائمة في المنطقة المعالَجة.",
    category: "الحساسية",
  },
  {
    id: 7,
    title: "نقص المناعة",
    image: "/images/maladies-dermatologiques.png",
    description:
      "لا يستطيع الجهاز المناعي الضعيف (فيروس نقص المناعة البشرية، زراعة الأعضاء، الأدوية المثبطة للمناعة) مقاومة العدوى بفعالية، ويُعرّض عملية الالتئام للخطر بشكل جدي.",
    category: "علم المناعة",
  },
  {
    id: 8,
    title: "الحمل والرضاعة",
    image: "/images/grossesse-allaitement.webp",
    description:
      "خلال فترتي الحمل والرضاعة، تؤثر التغيرات الهرمونية على الالتئام وثبات الصبغة. كما يمكن أن تطال مخاطر العدوى صحة الطفل.",
    category: "الأمومة",
  },
]

export default function ContraindicationsGrid() {
  const [hasInteracted, setHasInteracted] = useState(false)
  const [showHints, setShowHints] = useState(false)
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasInteracted) {
        setShowHints(true)
      }
    }, 2000)

    return () => clearTimeout(timer)
  }, [hasInteracted])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardId = Number.parseInt(entry.target.getAttribute("data-card-id") || "0")
            setVisibleCards((prev) => new Set([...prev, cardId]))
          }
        })
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    const cards = gridRef.current?.querySelectorAll("[data-card-id]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  const handleCardHover = () => {
    if (!hasInteracted) {
      setHasInteracted(true)
      setShowHints(false)
    }
  }

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
      {contraindications.map((item, index) => (
        <div
          key={item.id}
          data-card-id={item.id}
          className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-out overflow-hidden border-2 border-red-100 hover:border-red-300 hover:scale-105 transform ${
            visibleCards.has(item.id) ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{
            transitionDelay: `${index * 80}ms`,
          }}
          onMouseEnter={handleCardHover}
        >
          {showHints && !hasInteracted && (
            <div className="absolute top-3 right-3 z-10 opacity-50 transition-opacity duration-200 group-hover:opacity-0">
              <Image src="/images/cursor-icon.png" alt="تلميح للتمرير" width={20} height={20} className="drop-shadow-md" />
            </div>
          )}

          <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10 transition-transform duration-200 group-hover:scale-110">
            تحذير
          </div>

          <div className="relative h-64 overflow-hidden bg-gradient-to-br from-red-50 to-red-100">
            <Image
              src={item.image || "/placeholder.svg"}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-red-600 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 ease-out" />
          </div>

          <div className="p-6">
            <div className="mb-2">
              <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-1 rounded-full transition-colors duration-200 group-hover:bg-red-200">
                {item.category}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-red-700 transition-colors duration-200">
              {item.title}
            </h3>
          </div>

          <div className="absolute inset-0 bg-red-600 bg-opacity-95 text-white p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out flex flex-col justify-center transform translate-y-2 group-hover:translate-y-0">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3 transition-transform duration-200 group-hover:scale-110">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                </div>
                <h4 className="text-lg font-bold mb-2">لماذا يُعدّ هذا من موانع الاستعمال؟</h4>
              </div>
              <p className="text-sm leading-relaxed text-white text-opacity-90">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
