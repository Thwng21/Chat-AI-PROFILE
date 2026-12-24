import hoc1 from "../assets/web/h1.webp";
import hoc2 from "../assets/web/h2.webp";
import hoc3 from "../assets/web/h3.webp";
import hoc4 from "../assets/web/h4.webp";
import hoc5 from "../assets/web/h5.webp";
import code1 from "../assets/web/lt1.webp";
import code3 from "../assets/web/lt3.webp";
import code4 from "../assets/web/lt4.webp";
import code5 from "../assets/web/lt5.webp";
import code6 from "../assets/web/lt6.webp";
import design from "../assets/web/ds.webp";
import football from "../assets/web/db.webp";
import { activityContent } from "./activityContent";

const images = {
  coding: [code4, code6, code3, code1, code5],
  design: [design],
  study: [hoc4, hoc1, hoc2, hoc3, hoc5],
  sport: [football],
};

export const activities = activityContent.map((item) => ({ ...item, images: images[item.id] ?? [] }));
