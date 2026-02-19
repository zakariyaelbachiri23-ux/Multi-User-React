import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// In a real app, these would be separate JSON files
const resources = {
  en: {
    translation: {
      "welcome": "Welcome back",
      "login_subtitle": "Sign in to manage your fleet",
      "username": "Username",
      "login_action": "Sign In",
      "logging_in": "Signing in...",
      "dashboard": "Dashboard",
      "vehicles": "Vehicles",
      "trips": "Trips",
      "maintenance": "Maintenance",
      "log_trip": "Log Trip",
      "log_maintenance": "Log Maintenance",
      "total_distance": "Total Distance",
      "fuel_consumed": "Fuel Consumed",
      "recent_activity": "Recent Activity",
      "my_vehicles": "My Vehicles",
      "logout": "Logout",
      "driver": "Driver",
      "manager": "Manager",
      "role": "Role",
      "save": "Save",
      "cancel": "Cancel",
      "date": "Date",
      "distance": "Distance",
      "cost": "Cost",
      "notes": "Notes",
      "type": "Type",
      "vehicle": "Vehicle",
      "km": "km",
      "liters": "L",
      "search_placeholder": "Search records...",
      "no_records": "No records found",
      "create_success": "Record created successfully",
      "maintenance_types": {
        "oil_change": "Oil Change",
        "tires": "Tires",
        "brakes": "Brakes",
        "part_replacement": "Part Replacement",
        "cleaning": "Cleaning",
        "checkup": "Checkup",
        "other": "Other"
      },
      "user_guide": "User Guide",
      "manager_guide": "Manager Guide",
      "car_type": "Car Type",
      "sedan": "Sedan",
      "suv": "SUV",
      "truck": "Truck",
      "van": "Van"
    }
  },
  de: {
    translation: {
      "welcome": "Willkommen zurück",
      "login_subtitle": "Anmelden zur Flottenverwaltung",
      "username": "Benutzername",
      "login_action": "Anmelden",
      "logging_in": "Anmelden...",
      "dashboard": "Dashboard",
      "vehicles": "Fahrzeuge",
      "trips": "Fahrten",
      "maintenance": "Wartung",
      "log_trip": "Fahrt erfassen",
      "log_maintenance": "Wartung erfassen",
      "total_distance": "Gesamtstrecke",
      "fuel_consumed": "Kraftstoffverbrauch",
      "recent_activity": "Letzte Aktivitäten",
      "my_vehicles": "Meine Fahrzeuge",
      "logout": "Abmelden",
      "driver": "Fahrer",
      "manager": "Manager",
      "role": "Rolle",
      "save": "Speichern",
      "cancel": "Abbrechen",
      "date": "Datum",
      "distance": "Distanz",
      "cost": "Kosten",
      "notes": "Notizen",
      "type": "Typ",
      "vehicle": "Fahrzeug",
      "km": "km",
      "liters": "L",
      "search_placeholder": "Einträge suchen...",
      "no_records": "Keine Einträge gefunden",
      "create_success": "Eintrag erfolgreich erstellt",
      "maintenance_types": {
        "oil_change": "Ölwechsel",
        "tires": "Reifen",
        "brakes": "Bremsen",
        "part_replacement": "Teileaustausch",
        "cleaning": "Reinigung",
        "checkup": "Inspektion",
        "other": "Sonstiges"
      }
    }
  },
  ar: {
    translation: {
      "welcome": "مرحباً بعودتك",
      "login_subtitle": "سجل الدخول لإدارة أسطولك",
      "username": "اسم المستخدم",
      "login_action": "تسجيل الدخول",
      "logging_in": "جاري تسجيل الدخول...",
      "client_login": "تسجيل دخول العميل",
      "manager_login": "تسجيل دخول المدير",
      "dashboard": "لوحة التحكم",
      "vehicles": "المركبات",
      "trips": "الرحلات",
      "maintenance": "الصيانة",
      "log_trip": "سجل رحلة",
      "log_maintenance": "سجل صيانة",
      "total_distance": "المسافة الكلية",
      "fuel_consumed": "الوقود المستهلك",
      "recent_activity": "النشاط الأخير",
      "my_vehicles": "مركباتي",
      "logout": "تسجيل خروج",
      "driver": "سائق",
      "manager": "مدير",
      "role": "الدور",
      "save": "حفظ",
      "cancel": "إلغاء",
      "date": "التاريخ",
      "distance": "المسافة",
      "cost": "التكلفة",
      "notes": "ملاحظات",
      "type": "النوع",
      "vehicle": "المركبة",
      "km": "كم",
      "liters": "لتر",
      "search_placeholder": "بحث في السجلات...",
      "no_records": "لا توجد سجلات",
      "create_success": "تم إنشاء السجل بنجاح",
      "maintenance_types": {
        "oil_change": "تغيير زيت",
        "tires": "إطارات",
        "brakes": "فرامل",
        "part_replacement": "استبدال قطع",
        "cleaning": "تنظيف",
        "checkup": "فحص",
        "other": "أخرى"
      },
      "user_guide": "دليل المستخدم",
      "manager_guide": "دليل المدير",
      "car_type": "نوع السيارة",
      "sedan": "سيدان",
      "suv": "دفع رباعي",
      "truck": "شاحنة",
      "van": "فان"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
