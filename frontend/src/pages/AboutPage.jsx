import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle } from 'lucide-react';

const Section = ({ title, children, bg = 'white' }) => (
  <section className={`py-12 ${bg === 'gray' ? 'bg-gray-50' : 'bg-white'}`}>
    <div className="container mx-auto px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{title}</h2>
        <div className="prose prose-lg max-w-none prose-p:leading-loose prose-ul:list-disc prose-ul:pr-6 prose-li:leading-loose prose-strong:text-gray-900" dir="rtl">
          {children}
        </div>
      </div>
    </div>
  </section>
);

const Bullet = ({ children }) => (
  <li className="flex items-start gap-3 text-gray-700">
    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
    <span>{children}</span>
  </li>
);

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="py-20" style={{ backgroundColor: '#FAF8F5' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">من نحن</h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              يُعد الأسطورة أونلاين منصة رائدة في مجال الدفع الإلكتروني والخدمات الرقمية، تأسست برؤية طموحة لتلبية الاحتياجات المتزايدة في السوق اليمني والإقليمي، من خلال حلول رقمية مبتكرة تُسهم في تسهيل حياة الأفراد والشركات على حد سواء.
              نحن نعمل على بناء منظومة متكاملة تجمع بين التكنولوجيا المتقدمة والخدمات المتنوعة، لتقديم تجربة دفع إلكتروني آمنة، سريعة، وموثوقة تتماشى مع أعلى المعايير العالمية.
            </p>
          </div>
        </div>
      </section>

      <Section title="هويتنا">
        <ul className="space-y-3">
          <Bullet>الابتكار: تطوير حلول رقمية ذكية تعكس أحدث التوجهات التقنية.</Bullet>
          <Bullet>الريادة: تعزيز مكانتنا كمنصة الدفع الإلكتروني الأولى في اليمن.</Bullet>
          <Bullet>الثقة: ضمان أعلى مستويات الأمان والشفافية في كل خدمة نقدمها.</Bullet>
          <Bullet>التميز: توفير تجربة مستخدم استثنائية تتجاوز توقعات العملاء.</Bullet>
        </ul>
      </Section>

      <Section title="خدماتنا" bg="gray">
        <p className="text-gray-700 mb-6">نقدم عبر الأسطورة أونلاين مجموعة شاملة من الخدمات الرقمية التي تلبي احتياجات السوق المحلي والإقليمي، وتشمل:</p>
        <ul className="space-y-3">
          <Bullet>خدمات الاتصالات: دفع الرصيد والباقات والفواتير لكافة شبكات الاتصالات اليمنية.</Bullet>
          <Bullet>خدمات الإنترنت: تسديد اشتراكات الإنترنت المحلية بمرونة وسرعة.</Bullet>
          <Bullet>الألعاب الإلكترونية: شحن أشهر الألعاب العالمية مباشرة عبر التطبيق.</Bullet>
          <Bullet>البطاقات الرقمية: بطاقات مسبقة الدفع لتطبيقات ومنصات عالمية (تيك توك، نيتفلكس، جوجل بلاي، آيتونز، سبوتيفاي وغيرها).</Bullet>
          <Bullet>العملات الرقمية: شحن وتداول العملات الرقمية بأمان موثوق.</Bullet>
          <Bullet>الخدمات المتجددة: توسع مستمر لتغطية احتياجات جديدة في السوق الرقمي.</Bullet>
        </ul>
      </Section>

      <Section title="رؤيتنا">
        <p className="text-gray-700">
          أن نصبح المنصة الأكثر تأثيرًا وموثوقية في مجال الدفع الإلكتروني والخدمات الرقمية في اليمن والمنطقة، عبر تقديم خدمات مبتكرة وبنية تحتية قوية تعزز التحول الرقمي المستدام.
        </p>
      </Section>

      <Section title="رسالتنا" bg="gray">
        <p className="text-gray-700">
          تمكين الأفراد والشركات من الوصول إلى خدمات دفع رقمية متكاملة، سريعة، وآمنة، تواكب التطورات العالمية وتُسهم في بناء مجتمع رقمي متطور.
        </p>
      </Section>

      <Section title="قيمنا الأساسية">
        <ul className="space-y-3">
          <Bullet>الأمان: حماية بيانات ومعاملات العملاء وفق أحدث أنظمة الأمان الرقمي.</Bullet>
          <Bullet>الشفافية: الالتزام بالوضوح والنزاهة في جميع التعاملات.</Bullet>
          <Bullet>الكفاءة: تقديم خدمات ذات جودة عالية وبأعلى درجات الاحترافية.</Bullet>
          <Bullet>الابتكار المستمر: تطوير وتحديث مستمر لتلبية احتياجات العملاء.</Bullet>
          <Bullet>خدمة العملاء: الاستجابة السريعة والدعم المستمر لتعزيز رضا المستخدمين.</Bullet>
        </ul>
      </Section>

      <Section title="التزامنا" bg="gray">
        <ul className="space-y-3">
          <Bullet>توفير بيئة رقمية آمنة وموثوقة.</Bullet>
          <Bullet>تقديم أسعار تنافسية دون المساس بجودة الخدمة.</Bullet>
          <Bullet>الاستثمار في البنية التحتية التقنية لمواكبة النمو الرقمي.</Bullet>
          <Bullet>بناء شراكات استراتيجية لدعم توسع الخدمات.</Bullet>
          <Bullet>تحسين تجربة المستخدم عبر التحديثات المستمرة.</Bullet>
        </ul>
      </Section>

      <Section title="لماذا الأسطورة أونلاين؟">
        <ul className="space-y-3">
          <Bullet>شمولية الخدمات: جميع الحلول الرقمية في تطبيق واحد.</Bullet>
          <Bullet>معايير عالمية: جودة عالية وأمان متكامل.</Bullet>
          <Bullet>سهولة الاستخدام: واجهة بسيطة تناسب جميع الفئات.</Bullet>
          <Bullet>دعم مستمر: خدمة عملاء متوفرة على مدار الساعة.</Bullet>
          <Bullet>توسع مستقبلي: خطط تطويرية لتغطية نطاقات أوسع من الخدمات.</Bullet>
        </ul>
      </Section>

      <Section title="ميزتنا التنافسية" bg="gray">
        <p className="text-gray-700">
          يتميز الأسطورة أونلاين بدمج التنوع الشامل، الأمان المتقدم، والسهولة المطلقة في منصة واحدة، مما يجعله الخيار الأمثل لكل من يبحث عن تجربة دفع إلكتروني متكاملة تلبي احتياجاته اليومية وتمنحه راحة البال.
        </p>
      </Section>

      <Section title="رؤيتنا المستقبلية">
        <p className="text-gray-700 mb-4">
          نحن نطمح إلى توسيع نطاق خدماتنا بما يتجاوز السوق المحلي، لنكون علامة رائدة في الدفع الرقمي إقليميًا ودوليًا. تركز استراتيجيتنا المستقبلية على:
        </p>
        <ul className="space-y-3">
          <Bullet>توسيع قاعدة الخدمات: إضافة حلول جديدة مثل المحافظ الإلكترونية، بوابات الدفع للتجارة الإلكترونية، والخدمات المالية المتقدمة.</Bullet>
          <Bullet>التكامل مع القطاعات المختلفة: دعم المؤسسات التعليمية، التجارية، والخدمية عبر حلول دفع ذكية.</Bullet>
          <Bullet>اعتماد أحدث التقنيات: كالذكاء الاصطناعي والبلوكشين لتعزيز الكفاءة والأمان.</Bullet>
          <Bullet>المساهمة في الاقتصاد الرقمي: لعب دور محوري في دعم التحول الرقمي على المستوى الوطني والإقليمي.</Bullet>
        </ul>
      </Section>

      <Section title="التوسع والشراكات" bg="gray">
        <p className="text-gray-700 mb-4">
          ندرك أن النجاح لا يُبنى بمعزل عن الآخرين، لذلك نولي أهمية كبرى لبناء شراكات استراتيجية مع:
        </p>
        <ul className="space-y-3">
          <Bullet>شركات الاتصالات المحلية والإقليمية.</Bullet>
          <Bullet>مزوّدي خدمات الإنترنت.</Bullet>
          <Bullet>منصات الألعاب العالمية.</Bullet>
          <Bullet>الشركات التقنية والمالية (FinTech).</Bullet>
          <Bullet>المؤسسات التجارية والخدمية.</Bullet>
        </ul>
        <p className="text-gray-700 mt-4">
          من خلال هذه الشراكات، نسعى لتوسيع شبكة خدماتنا وتعزيز مكانتنا كمنصة موثوقة تُلبي احتياجات المستخدمين وتفتح آفاقًا جديدة للنمو المستدام.
        </p>
      </Section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">جاهز للتعاون معنا؟</h3>
          <p className="text-white/90 max-w-3xl mx-auto mb-6">
            تواصل معنا لنتحدث عن الشراكات، أو لمعرفة كيف يمكننا تلبية احتياجاتك في الدفع الإلكتروني.
          </p>
          <a href="/contact" className="inline-block bg-white text-orange-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
            تواصل معنا
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;