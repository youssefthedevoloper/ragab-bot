module.exports = {
    // === أولاً: دفتر أحوال الأفراد ===
    ahwalHodor: (moraher, data) => {
        const now = new Date();
        const dateStr = now.toLocaleDateString('ar-EG');
        const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

        return `
بند ( ) أحوال:
في ساعته وتاريخه ومقره أثبتنا الآتي:
حضر للقسم  (${data.rank}/ ${data.name})، وحيث قام المذكور باستلام التعيين والعهدة الأميرية المنصرفة له كاملة وسليمة، وتم تلقينه التعليمات المستديمة والخطط التأمينية اللازمة، ومروراً عليه تبين انتظام أحواله ولا توجد ثمة ملاحظات.

وأقفل البند في ساعته وتاريخه عقب إثبات ما تقدم ذكره،،
محرر البند: أ.ش/ رجب الدمنهوري
التاريخ: ${dateStr} | الساعة: ${timeStr}
`.trim();
    },

    ahwalEnseraf: (moraher, data) => {
        const now = new Date();
        const dateStr = now.toLocaleDateString('ar-EG');
        const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

        return `
بند ( ) أحوال:
في ساعته وتاريخه ومقره أثبتنا الآتي:
تبلغ لنا انصراف  (${data.rank}/ ${data.name})، وحيث قام المذكور بتسليم عهدته الأميرية المنصرفة له كاملة وسليمة لمخزن القسم، وبالمرور عليه ومراجعة أحواله تبين عدم وجود ثمة ملاحظات، وصُرح له بالانصراف للراحة.

وأقفل البند في ساعته وتاريخه عقب إثبات ما تقدم ذكره،،
محرر البند: أ.ش/ رجب الدمنهوري
التاريخ: ${dateStr} | الساعة: ${timeStr}
`.trim();
    },

    // === ثانياً: دفتر أحوال الحجز (جديد) ===
    // بند إيداع وسجن متهم
    hajzIn: (moraher, data) => {
        const now = new Date();
        const dateStr = now.toLocaleDateString('ar-EG');
        const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

        return `
بند ( ) أحوال الحجز:
في ساعته وتاريخه ومقره أثبتنا الآتي:
بمعرفتنا نحن  (${data.rank}/ ${moraher})، تم قيد وإيداع المتهم المدعو/ ${data.prisonerName} داخل حجز القسم، وذلك على ذمة واقعة (${data.crime})، وحيث تم تجريد المذكور من كافة متعلقاته الشخصية وحفظها بأمانات القسم، وبتوقيع الكشف الطبي الظاهري عليه تبين سلامته وخلوه من ثمة إصابات، وجاري اتخاذ الإجراءات القانونية عرضه على النيابة العامة.

وأقفل البند في ساعته وتاريخه عقب إثبات ما تقدم،،
محرر البند: ${data.rank}/ ${moraher}
التاريخ: ${dateStr} | الساعة: ${timeStr}
`.trim();
    },

    // بند صرف وإخراج متهم
    hajzOut: (moraher, data) => {
        const now = new Date();
        const dateStr = now.toLocaleDateString('ar-EG');
        const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

        return `
بند ( ) أحوال الحجز:
في ساعته وتاريخه ومقره أثبتنا الآتي:
بمعرفتنا نحن  (${data.rank}/ ${moraher})، تم صرف وإخراج المتهم المدعو/ ${data.prisonerName} من داخل حجز القسم، والمحبوس على ذمة واقعة (${data.crime})، وذلك بقصد (${data.reason})، وتم تسليم المذكور أماناته ومتعلقاته الشخصية كاملة عقب التوقيع منه بالاستلام، وتبين انتظام أحوال الحجز ولا توجد ثمة ملاحظات.

وأقفل البند في ساعته وتاريخه عقب إثبات ما تقدم،..
محرر البند: ${data.rank}/ ${moraher}
التاريخ: ${dateStr} | الساعة: ${timeStr}
`.trim();
    },

    // === ثالثاً: دفتر قيد المحاضر والوقائع (جديد) ===
    policeReport: (moraher, data) => {
        const now = new Date();
        const dateStr = now.toLocaleDateString('ar-EG');
        const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

        return `
قطاع الأمن العام | إدارة البحث الجنائي
        محضر أحوال رقم (   ) لسنة ٢٠٢٦
--------------------------------------------------
فتح المحضر في ساعته وتاريخه ومقره،،
أنه في يوم (${dateStr}) وفي تمام الساعة (${timeStr}) بمقر وحدة المباحث بالقسم، نحن الـ (${data.rank}/ ${moraher}) محرر المحضر صيانةً للحقوق والواجبات.

مَثُل أمامنا المدعو/ ${data.reporter} (شاكي/ مبلغ)
وضد المدعو/ ${data.suspect} (مشكو في حقه/ متهم)

وجاء بمضمون بلاغه الآتي:
( ${data.details} )

وعليه، أثبتنا ما تقدم من أقوال وبلاغ رسمي، وتم قيد الواقعة بسجلات القسم الرسمية تحت بند أحوال الوقائع، وجاري التحري حول ملابسات الواقعة وإخطار النيابة العامة لمباشرة التحقيقات.

أقفل المحضر في ساعته وتاريخه عقب إثبات ما تقدم ذكره،،
محرر المحضر: ${data.rank}/ ${moraher}
--------------------------------------------------
`.trim();
    }

};