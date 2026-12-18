/**
 * ONE place for contact details and the form endpoint.
 * Change values here, rebuild, redeploy. Nothing else in the code hard-codes them.
 */
export const SITE = {
  url: 'https://www.scsbelt.com',
  legalNameEn: 'SCS TECHNOLOGY (TIANJIN) CO., LTD.',
  legalNameZh: '星华兴科技（天津）有限公司',
  shortEn: 'SCS',
  shortZh: '星华兴（SCS）',
  foundingDate: '2022-08-02',
  email: 'frank@scstech.com.cn',
  mobile: { tel: '+8613920075127', display: '+86 139 2007 5127', displayZh: '139 2007 5127' },
  office: { tel: '+862229319339', display: '+86 22 2931 9339', displayZh: '022-2931 9339' },
  /** WeChat ID = the mobile number (FACTS A13). */
  wechatId: '13920075127',
  /** WhatsApp Business "SCS MANURE BELT" (owner's QR, 2026-11-27). */
  whatsapp: 'https://wa.me/message/YXUZZAE7IW6RJ1' as string,
  /** ICP filing number for the Chinese site (CONFIRM #42). Empty = not shown. */
  icp: '' as string,
};

/**
 * Lead form endpoint: Cloudflare Worker "scs-lead" (Canlah account, source in the project's
 * _source/lead-worker/). It e-mails each enquiry to sales; the destination address is a Worker
 * secret and must never be written into this site. Returns {success:true}.
 */
export const FORM = {
  endpoint: 'https://lead.scsbelt.com/submit',
  /** Seconds a human needs at minimum; faster submits are treated as bots. */
  minSeconds: 3,
};

/**
 * Host for share images (og:image). www.scstech.com.cn still serves the old site;
 * www.scsbelt.com is this build. On Vercel builds we use the
 * project's production domain (Vercel picks the custom domain automatically once one is attached).
 * Canonical URLs always use SITE.url.
 */
const vercelProd = (globalThis as any).process?.env?.VERCEL_PROJECT_PRODUCTION_URL as string | undefined;
export const OG_BASE: string = (globalThis as any).process?.env?.OG_BASE || (vercelProd ? `https://${vercelProd}` : SITE.url);
