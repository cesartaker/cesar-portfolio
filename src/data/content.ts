export const pilot = {
    name: "Cesar Baute",
    role: "Full Stack Developer",
    location: "Caracas, Venezuela",
};

export const profile = {
    eyebrow:"01 // PROFILE",
    paragraphs: [
        "Lead Developer en Corporación Tripiven C.A., trabajando en la plataforma Lobbi, y estudiante de Ingeniería en Computación terminando su carrera en la Universidad Católica Andrés Bello (UCAB).",
        "Actualmente el desarrollador principal y contacto directo con el cliente en Delmont BPO — un ERP completo construido desde cero para una empresa de BPO, cubriendo HR, Operaciones, Calidad, Soporte y un módulo de Reclutamiento/ATS.",
        "Cómodo moviéndose por todo el stack: arquitectura backend, entrega frontend, diseño de base de datos, despliegue, y cada vez más, construyendo workflows de desarrollo asistidos por IA."
    ],
};

export type ModuleGroup ={
    code: string ;
    label:string ;
    items:string[];
};

export const modules: ModuleGroup[] = [
    { code: "01", label: "Core Stack", items: ["NestJS", "TypeScript", "React", "React Native"] },
    { code: "02", label: "Also Fluent In", items: ["Laravel", "Vue.js", "C# / .NET"] },
    { code: "03", label: "Data Layer", items: ["PostgreSQL", "MySQL"] },
]