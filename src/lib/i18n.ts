import { enUS, es, fr, de, ja, zhCN } from 'date-fns/locale';

export type SupportedLocale = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh';

export interface Translation {
  calendar: {
    monthNames: string[];
    dayNames: string[];
    today: string;
    noEntries: string;
    newEntry: string;
  };
  editor: {
    titlePlaceholder: string;
    contentPlaceholder: string;
    ready: string;
    saving: string;
    saved: string;
    saveFailed: string;
    delete: string;
    deleteConfirm: string;
    untitledEntry: string;
    headerPlaceholder: string;
    quotePlaceholder: string;
    quoteAuthorPlaceholder: string;
  };
  dateFormat: {
    monthYear: string;
    fullDate: string;
    time: string;
  };
}

export const translations: Record<SupportedLocale, Translation> = {
  en: {
    calendar: {
      monthNames: [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ],
      dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      today: "Today's Entries",
      noEntries: 'No entries for this date',
      newEntry: '+ New Entry'
    },
    editor: {
      titlePlaceholder: 'Entry title...',
      contentPlaceholder: "What's on your mind today?",
      ready: 'Ready',
      saving: 'Saving...',
      saved: 'Saved',
      saveFailed: 'Save failed',
      delete: 'Delete',
      deleteConfirm: 'Are you sure you want to delete this entry?',
      untitledEntry: 'Untitled Entry',
      headerPlaceholder: 'Enter a header',
      quotePlaceholder: 'Enter a quote',
      quoteAuthorPlaceholder: "Quote's author"
    },
    dateFormat: {
      monthYear: 'MMMM yyyy',
      fullDate: 'MMMM d, yyyy',
      time: 'h:mm a'
    }
  },
  es: {
    calendar: {
      monthNames: [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
      ],
      dayNames: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
      today: 'Entradas de Hoy',
      noEntries: 'Sin entradas para esta fecha',
      newEntry: '+ Nueva Entrada'
    },
    editor: {
      titlePlaceholder: 'Título de la entrada...',
      contentPlaceholder: '¿Qué tienes en mente hoy?',
      ready: 'Listo',
      saving: 'Guardando...',
      saved: 'Guardado',
      saveFailed: 'Error al guardar',
      delete: 'Eliminar',
      deleteConfirm: '¿Estás seguro de que quieres eliminar esta entrada?',
      untitledEntry: 'Entrada Sin Título',
      headerPlaceholder: 'Ingresa un encabezado',
      quotePlaceholder: 'Ingresa una cita',
      quoteAuthorPlaceholder: 'Autor de la cita'
    },
    dateFormat: {
      monthYear: 'MMMM yyyy',
      fullDate: 'd \'de\' MMMM \'de\' yyyy',
      time: 'H:mm'
    }
  },
  fr: {
    calendar: {
      monthNames: [
        'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
        'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
      ],
      dayNames: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
      today: "Entrées d'Aujourd'hui",
      noEntries: 'Aucune entrée pour cette date',
      newEntry: '+ Nouvelle Entrée'
    },
    editor: {
      titlePlaceholder: 'Titre de l\'entrée...',
      contentPlaceholder: 'À quoi pensez-vous aujourd\'hui ?',
      ready: 'Prêt',
      saving: 'Enregistrement...',
      saved: 'Enregistré',
      saveFailed: 'Échec de l\'enregistrement',
      delete: 'Supprimer',
      deleteConfirm: 'Êtes-vous sûr de vouloir supprimer cette entrée ?',
      untitledEntry: 'Entrée Sans Titre',
      headerPlaceholder: 'Entrez un en-tête',
      quotePlaceholder: 'Entrez une citation',
      quoteAuthorPlaceholder: 'Auteur de la citation'
    },
    dateFormat: {
      monthYear: 'MMMM yyyy',
      fullDate: 'd MMMM yyyy',
      time: 'HH:mm'
    }
  },
  de: {
    calendar: {
      monthNames: [
        'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
        'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
      ],
      dayNames: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
      today: 'Heutige Einträge',
      noEntries: 'Keine Einträge für dieses Datum',
      newEntry: '+ Neuer Eintrag'
    },
    editor: {
      titlePlaceholder: 'Eintragstitel...',
      contentPlaceholder: 'Was beschäftigt Sie heute?',
      ready: 'Bereit',
      saving: 'Speichern...',
      saved: 'Gespeichert',
      saveFailed: 'Speichern fehlgeschlagen',
      delete: 'Löschen',
      deleteConfirm: 'Sind Sie sicher, dass Sie diesen Eintrag löschen möchten?',
      untitledEntry: 'Unbenannter Eintrag',
      headerPlaceholder: 'Überschrift eingeben',
      quotePlaceholder: 'Zitat eingeben',
      quoteAuthorPlaceholder: 'Autor des Zitats'
    },
    dateFormat: {
      monthYear: 'MMMM yyyy',
      fullDate: 'd. MMMM yyyy',
      time: 'HH:mm'
    }
  },
  ja: {
    calendar: {
      monthNames: [
        '1月', '2月', '3月', '4月', '5月', '6月',
        '7月', '8月', '9月', '10月', '11月', '12月'
      ],
      dayNames: ['日', '月', '火', '水', '木', '金', '土'],
      today: '今日のエントリー',
      noEntries: 'この日のエントリーはありません',
      newEntry: '+ 新しいエントリー'
    },
    editor: {
      titlePlaceholder: 'エントリーのタイトル...',
      contentPlaceholder: '今日は何を考えていますか？',
      ready: '準備完了',
      saving: '保存中...',
      saved: '保存済み',
      saveFailed: '保存に失敗しました',
      delete: '削除',
      deleteConfirm: 'このエントリーを削除してもよろしいですか？',
      untitledEntry: 'タイトルなしのエントリー',
      headerPlaceholder: 'ヘッダーを入力',
      quotePlaceholder: '引用を入力',
      quoteAuthorPlaceholder: '引用の著者'
    },
    dateFormat: {
      monthYear: 'yyyy年M月',
      fullDate: 'yyyy年M月d日',
      time: 'H:mm'
    }
  },
  zh: {
    calendar: {
      monthNames: [
        '一月', '二月', '三月', '四月', '五月', '六月',
        '七月', '八月', '九月', '十月', '十一月', '十二月'
      ],
      dayNames: ['日', '一', '二', '三', '四', '五', '六'],
      today: '今日的条目',
      noEntries: '此日期没有条目',
      newEntry: '+ 新条目'
    },
    editor: {
      titlePlaceholder: '条目标题...',
      contentPlaceholder: '您今天在想什么？',
      ready: '就绪',
      saving: '保存中...',
      saved: '已保存',
      saveFailed: '保存失败',
      delete: '删除',
      deleteConfirm: '您确定要删除此条目吗？',
      untitledEntry: '无标题条目',
      headerPlaceholder: '输入标题',
      quotePlaceholder: '输入引用',
      quoteAuthorPlaceholder: '引用作者'
    },
    dateFormat: {
      monthYear: 'yyyy年M月',
      fullDate: 'yyyy年M月d日',
      time: 'HH:mm'
    }
  }
};

export const dateLocales = {
  en: enUS,
  es: es,
  fr: fr,
  de: de,
  ja: ja,
  zh: zhCN
};

export const languageNames = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  ja: '日本語',
  zh: '中文'
};

class I18n {
  private currentLocale: SupportedLocale = 'en';
  private listeners: (() => void)[] = [];

  constructor() {
    // Load saved locale from localStorage (only on client side)
    if (typeof window !== 'undefined') {
      const savedLocale = localStorage.getItem('journal_locale') as SupportedLocale;
      if (savedLocale && translations[savedLocale]) {
        this.currentLocale = savedLocale;
      } else {
        // Detect browser language
        const browserLang = navigator.language.split('-')[0] as SupportedLocale;
        if (translations[browserLang]) {
          this.currentLocale = browserLang;
        }
      }
    }
  }

  getLocale(): SupportedLocale {
    return this.currentLocale;
  }

  setLocale(locale: SupportedLocale): void {
    if (translations[locale]) {
      this.currentLocale = locale;
      if (typeof window !== 'undefined') {
        localStorage.setItem('journal_locale', locale);
      }
      this.notifyListeners();
    }
  }

  t(): Translation {
    return translations[this.currentLocale];
  }

  getDateLocale() {
    return dateLocales[this.currentLocale];
  }

  onChange(callback: () => void): void {
    this.listeners.push(callback);
  }

  private notifyListeners(): void {
    this.listeners.forEach(callback => callback());
  }
}

export const i18n = new I18n();