import teacher1 from "../assets/web/teacheros-1.webp";
import teacher2 from "../assets/web/teacheros-2.webp";
import teacher3 from "../assets/web/teacheros-3.webp";
import gwouthfit1 from "../assets/web/gwouthfit-1.webp";
import gwouthfit2 from "../assets/web/gwouthfit-2.webp";
import gwouthfit3 from "../assets/web/gwouthfit-3.webp";
import gwouthfit4 from "../assets/web/gwouthfit-4.webp";
import ttlive1 from "../assets/web/ttlive-1.webp";
import ttlive2 from "../assets/web/ttlive-2.webp";
import ttlive3 from "../assets/web/ttlive-3.webp";
import ttlive4 from "../assets/web/ttlive-4.webp";
import piccap1 from "../assets/web/piccap-1.webp";
import piccap2 from "../assets/web/piccap-2.webp";
import piccap3 from "../assets/web/piccap-3.webp";
import piccap4 from "../assets/web/piccap-4.webp";
import gopark1 from "../assets/web/gopark-1.webp";
import gopark2 from "../assets/web/gopark-2.webp";
import gopark3 from "../assets/web/pra7.webp";
import gopark4 from "../assets/web/pra9.webp";
import vanxe1 from "../assets/web/vanxequan-1.webp";
import vanxe2 from "../assets/web/vanxequan-2.webp";
import vanxe3 from "../assets/web/vanxequan-3.webp";
import xuanno1 from "../assets/web/xuanno-1.webp";
import xuanno2 from "../assets/web/xuanno-2.webp";
import xuanno3 from "../assets/web/xuanno-3.webp";
import xuanno4 from "../assets/web/xuanno-4.webp";
import { projectContent } from "./projectContent";

const images = {
  teacheros: [teacher1, teacher2, teacher3],
  gwouthfit: [gwouthfit1, gwouthfit2, gwouthfit3, gwouthfit4],
  ttlive: [ttlive1, ttlive3, ttlive4, ttlive2],
  piccap: [piccap1, piccap2, piccap3, piccap4],
  xuanno: [xuanno1, xuanno2, xuanno3, xuanno4],
  gopark: [gopark1, gopark2, gopark3, gopark4],
  vanxequan: [vanxe1, vanxe2, vanxe3],
};

export const projects = projectContent.map((item) => ({ ...item, images: images[item.id] ?? [] }));
