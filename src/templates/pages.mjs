import { html, raw, fill } from './html.mjs';
import { icon } from './icons.mjs';
import { heroMock } from './mock.mjs';
import { requestForm } from './form.mjs';

function eyebrow(text) {
  return html`<p class="eyebrow">${text}</p>`;
}

function pageHero(ctx, { eyebrow: eb, title, lead, narrow = false, centered = false }) {
  return html`<section class="page-hero${narrow ? ' page-hero-narrow' : ''}${centered ? ' page-hero-centered' : ''}">
  <div class="container">
    ${eb ? eyebrow(eb) : ''}
    <h1>${title}</h1>
    ${lead ? html`<p class="lead">${lead}</p>` : ''}
  </div>
</section>`;
}

function ctaBand(ctx, { title, body, button }) {
  const { t, cfg } = ctx;
  return html`<section class="cta-band" aria-labelledby="cta-title">
  <div class="container">
    <div class="cta-panel">
      <div class="cta-copy">
        <h2 id="cta-title">${title}</h2>
        <p>${body}</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-light btn-lg" href="${ctx.href('requestAccess')}">${button}${icon('arrow', 'icon btn-icon')}</a>
        <p class="cta-signin">${t.home.ctaSignIn} <a href="${cfg.signInUrl}">${t.home.ctaSignInLink}</a></p>
      </div>
    </div>
  </div>
</section>`;
}

function mailLink(ctx) {
  const email = ctx.cfg.contactEmail;
  return html`<a href="mailto:${email}">${email}</a>`;
}

/* ---------------------------------------------------------------- Home */

export function home(ctx) {
  const { t } = ctx;
  const h = t.home;
  const p = t.pricing;
  const groups = t.features.groups;
  return html`<section class="hero">
  <div class="hero-grid-bg" aria-hidden="true"></div>
  <div class="container hero-inner">
    <div class="hero-copy">
      ${eyebrow(h.eyebrow)}
      <h1 class="hero-title">${h.titleLead} <span class="hero-title-end">${h.titleEnd}</span></h1>
      <p class="hero-sub">${h.subtitle}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="${ctx.href('requestAccess')}">${h.ctaPrimary}${icon('arrow', 'icon btn-icon')}</a>
        <a class="btn btn-secondary btn-lg" href="#how-it-works">${h.ctaSecondary}</a>
      </div>
      <ul class="hero-facts" aria-label="${h.factsLabel}">
        ${h.facts.map((fact) => html`<li>${icon('tick', 'icon')}${fact}</li>`)}
      </ul>
    </div>
    <div class="hero-visual">${heroMock(ctx)}</div>
  </div>
</section>

<section class="section values" aria-labelledby="values-title">
  <div class="container">
    <div class="section-head">
      ${eyebrow(h.valuesEyebrow)}
      <h2 id="values-title">${h.valuesTitle}</h2>
    </div>
    <ul class="value-grid">
      ${h.values.map(
        (v) => html`<li class="value-card">
        <span class="value-icon">${icon(v.icon)}</span>
        <h3>${v.title}</h3>
        <p>${v.body}</p>
      </li>`
      )}
    </ul>
  </div>
</section>

<section class="section how" id="how-it-works" tabindex="-1" aria-labelledby="how-title">
  <div class="container">
    <div class="section-head">
      ${eyebrow(h.howEyebrow)}
      <h2 id="how-title">${h.howTitle}</h2>
      <p class="section-lead">${h.howLead}</p>
    </div>
    <ol class="steps">
      ${h.steps.map(
        (s, i) => html`<li class="step">
        <span class="step-num" aria-hidden="true">${String(i + 1)}</span>
        <h3>${s.title}</h3>
        <p>${s.body}</p>
      </li>`
      )}
    </ol>
  </div>
</section>

<section class="section overview" aria-labelledby="overview-title">
  <div class="container">
    <div class="section-head section-head-row">
      <div>
        ${eyebrow(h.overviewEyebrow)}
        <h2 id="overview-title">${h.overviewTitle}</h2>
      </div>
      <a class="text-link" href="${ctx.href('features')}">${h.overviewLink}${icon('arrow', 'icon')}</a>
    </div>
    <ul class="overview-grid">
      ${groups.map(
        (g) => html`<li>
        <a class="overview-card" href="${ctx.href('features')}#${g.id}">
          <span class="overview-icon">${icon(g.icon)}</span>
          <span class="overview-text"><span class="overview-title">${g.title}</span><span class="overview-intro">${g.intro}</span></span>
        </a>
      </li>`
      )}
    </ul>
  </div>
</section>

${canadaSection(ctx)}

<section class="section pricing-teaser" aria-labelledby="pricing-teaser-title">
  <div class="container">
    <div class="teaser-panel">
      <div class="teaser-copy">
        ${eyebrow(p.homeEyebrow)}
        <h2 id="pricing-teaser-title">${p.homeTitle}</h2>
        <p>${p.homeBody}</p>
        <a class="text-link" href="${ctx.href('pricing')}">${p.homeLink}${icon('arrow', 'icon')}</a>
      </div>
      <ul class="teaser-plans">
        ${p.plans.map(
          (plan) => html`<li class="teaser-plan">
          <span class="teaser-name">${plan.name}</span>
          <span class="teaser-audience">${plan.audience}</span>
          <span class="teaser-price"><span class="teaser-from">${p.homeFrom}</span> <b>${plan.monthly}</b> ${p.perMonth}</span>
        </li>`
        )}
      </ul>
    </div>
  </div>
</section>

${ctaBand(ctx, { title: h.ctaTitle, body: h.ctaBody, button: h.ctaButton })}`;
}

// Every province and territory, by name in the page's language. Ontario
// carries the documents that are read automatically there today.
function canadaSection(ctx) {
  const { t, lang } = ctx;
  const c = t.home.canada;
  const provinces = Object.entries(t.form.provinces).sort((a, b) => a[1].localeCompare(b[1], lang));
  return html`<section class="section canada" aria-labelledby="canada-title">
  <div class="container canada-inner">
    <div class="canada-copy">
      ${eyebrow(c.eyebrow)}
      <h2 id="canada-title">${c.title}</h2>
      <p>${c.body}</p>
      <p class="canada-note">${icon('map', 'icon')}<span>${c.ontarioNote}</span></p>
    </div>
    <ul class="province-list" aria-label="${c.listLabel}">
      ${provinces.map(
        ([code, name]) => html`<li class="province${code === 'ON' ? ' is-featured' : ''}">
        <span class="province-code" aria-hidden="true">${code}</span>
        <span class="province-name">${name}${code === 'ON' ? html`<span class="province-tag">${c.ontarioTag}</span>` : ''}</span>
      </li>`
      )}
    </ul>
  </div>
</section>`;
}

/* ------------------------------------------------------------ Features */

export function features(ctx) {
  const { t } = ctx;
  const f = t.features;
  return html`${pageHero(ctx, { eyebrow: f.eyebrow, title: f.title, lead: f.lead })}

<div class="container features-layout">
  <nav class="feature-jump" aria-label="${f.jumpLabel}">
    <ul>
      ${f.groups.map((g) => html`<li><a href="#${g.id}">${icon(g.icon)}<span>${g.title}</span></a></li>`)}
    </ul>
  </nav>
  <div class="feature-groups">
    ${f.groups.map(
      (g) => html`<section class="feature-group" id="${g.id}" aria-labelledby="${g.id}-title">
      <div class="feature-group-head">
        <span class="feature-group-icon">${icon(g.icon)}</span>
        <div>
          <h2 id="${g.id}-title">${g.title}</h2>
          <p>${g.intro}</p>
        </div>
      </div>
      <ul class="feature-items">
        ${g.items.map(
          (item) => html`<li class="feature-item">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </li>`
        )}
      </ul>
    </section>`
    )}
  </div>
</div>

${ctaBand(ctx, { title: f.ctaTitle, body: f.ctaBody, button: f.ctaButton })}`;
}

/* ------------------------------------------------------ Request access */

export function requestAccess(ctx) {
  const { t, cfg } = ctx;
  const r = t.request;
  return html`<section class="page-hero page-hero-form">
  <div class="container form-layout form-layout-request">
    <div class="form-aside request-intro">
      ${eyebrow(r.eyebrow)}
      <h1>${r.title}</h1>
      <p class="lead">${r.lead}</p>
    </div>
    <div class="form-column request-form-column">
      ${requestForm(ctx, { headingLevel: 2 })}
    </div>
    <div class="form-aside request-details">
      <div class="aside-block">
        <h2 class="aside-title">${r.nextTitle}</h2>
        <ol class="next-steps">
          ${r.next.map((step, i) => html`<li><span class="next-num" aria-hidden="true">${String(i + 1)}</span><span>${step}</span></li>`)}
        </ol>
      </div>
      <div class="aside-block aside-contact">
        <h2 class="aside-title">${r.emailTitle}</h2>
        <p>${r.emailBody} ${mailLink(ctx)}</p>
      </div>
      <div class="aside-block aside-contact">
        <h2 class="aside-title">${r.signInTitle}</h2>
        <p><a href="${cfg.signInUrl}">${r.signInLink}</a></p>
      </div>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------- Contact */

export function contact(ctx) {
  const { t } = ctx;
  const c = t.contact;
  return html`${pageHero(ctx, { eyebrow: c.eyebrow, title: c.title, lead: c.lead })}
<section class="section section-tight contact-section">
  <div class="container form-layout">
    <div class="form-aside">
      <div class="contact-card">
        <span class="contact-icon">${icon('mail')}</span>
        <div>
          <h2 class="aside-title">${c.emailLabel}</h2>
          <p class="contact-email">${mailLink(ctx)}</p>
        </div>
      </div>
    </div>
    <div class="form-column">
      <h2 class="form-heading" id="contact-form-title">${c.formTitle}</h2>
      <p class="form-heading-lead">${c.formLead}</p>
      ${requestForm(ctx, { headingLevel: 3 })}
    </div>
  </div>
</section>`;
}

/* ----------------------------------------------------------------- FAQ */

export function faq(ctx) {
  const { t } = ctx;
  const q = t.faq;
  const pricingLink = html`<a href="${ctx.href('pricing')}">${q.pricingLink}</a>`;
  // An item with "ref" takes its answer from the pricing copy, so each of
  // those sentences exists once. An empty one (see the README) drops the item.
  const items = q.items
    .map((item) => ({ q: item.q, answer: item.ref ? t.pricing[item.ref] : item.a }))
    .filter((item) => item.answer);
  return html`${pageHero(ctx, { eyebrow: q.eyebrow, title: q.title, lead: q.lead, narrow: true })}
<section class="section section-tight">
  <div class="container container-narrow">
    <div class="faq-list">
      ${items.map(
        (item, i) => html`<details class="faq-item"${i === 0 ? raw(' open') : ''}>
        <summary><span>${item.q}</span>${icon('chevron', 'icon faq-chevron')}</summary>
        <div class="faq-answer"><p>${fill(item.answer, { pricing: pricingLink })}</p></div>
      </details>`
      )}
    </div>
    <div class="faq-more">
      <h2>${q.moreTitle}</h2>
      <p>${q.moreBody} ${mailLink(ctx)}</p>
      <a class="btn btn-primary" href="${ctx.href('requestAccess')}">${t.nav.requestAccess}${icon('arrow', 'icon btn-icon')}</a>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------- Pricing */

// The monthly / yearly switch is two radio buttons and CSS (:has), so it
// works without JavaScript and within the Content-Security-Policy.
function price(amount, per, period) {
  return html`<span class="price price-${period}"><span class="price-amount">${amount}</span> <span class="price-per">${per}</span></span>`;
}

export function pricing(ctx) {
  const { t } = ctx;
  const p = t.pricing;
  return html`${pageHero(ctx, { eyebrow: p.eyebrow, title: p.title, lead: p.lead, centered: true })}
<section class="section section-tight">
  <div class="container pricing">
    <fieldset class="billing">
      <legend class="sr-only">${p.billingLabel}</legend>
      <div class="billing-switch">
        <input class="billing-input" type="radio" name="billing" id="billing-monthly" value="monthly" checked>
        <label for="billing-monthly">${p.monthly}</label>
        <input class="billing-input" type="radio" name="billing" id="billing-yearly" value="yearly">
        <label for="billing-yearly">${p.yearly}</label>
      </div>
      <p class="billing-note">${p.yearlyNote}</p>
    </fieldset>

    <ul class="plan-grid">
      ${p.plans.map(
        (plan, i) => html`<li class="plan-card${i === p.plans.length - 1 ? ' is-featured' : ''}" id="${plan.id}">
        ${i === p.plans.length - 1 ? html`<p class="plan-badge">${p.badge}</p>` : ''}
        <h2 class="plan-name">${plan.name}</h2>
        <p class="plan-audience">${plan.audience}</p>
        <p class="plan-price">${price(plan.monthly, p.perMonth, 'monthly')}${price(plan.yearly, p.perYear, 'yearly')}</p>
        <ul class="plan-points">
          <li>${icon('tick', 'icon')}<span>${plan.included}</span></li>
          <li>${icon('tick', 'icon')}<span>${plan.extraLabel} ${price(plan.extraMonthly, p.perMonth, 'monthly')}${price(plan.extraYearly, p.perYear, 'yearly')}</span></li>
        </ul>
        <a class="btn ${i === p.plans.length - 1 ? 'btn-primary' : 'btn-secondary'} btn-block" href="${ctx.href('requestAccess')}">${p.ctaButton}${icon('arrow', 'icon btn-icon')}</a>
      </li>`
      )}
    </ul>

    <p class="pricing-tax">${p.taxNote}</p>
    ${p.paymentsNotice ? html`<p class="pricing-notice">${p.paymentsNotice}</p>` : ''}

    <div class="pricing-extra">
      <div class="pricing-block">
        <h2>${t.features.eyebrow}</h2>
        <p>${p.allFeatures}</p>
        <a class="text-link" href="${ctx.href('features')}">${p.allFeaturesLink}${icon('arrow', 'icon')}</a>
      </div>
      <div class="pricing-block" id="demo">
        <h2>${p.demoTitle}</h2>
        <p>${p.demo}</p>
      </div>
    </div>
  </div>
</section>

${ctaBand(ctx, { title: p.ctaTitle, body: p.ctaBody, button: p.ctaButton })}`;
}

/* --------------------------------------------------------------- Legal */

// The Terms and the Privacy Policy are the platform's own text, word for
// word: the files in src/legal/ go into the page as they are. Only their
// parts are placed: the version lines in the page header, the table of
// contents beside the text on wide screens.
function splitLegal(source) {
  const nav = source.match(/<nav\b[\s\S]*?<\/nav>/);
  if (!nav) return { intro: '', toc: '', body: source };
  return {
    intro: source.slice(0, nav.index).trim(),
    toc: nav[0],
    body: source.slice(nav.index + nav[0].length).trim(),
  };
}

export function legal(ctx, which) {
  const { t } = ctx;
  const l = t.legal;
  const title = which === 'privacy' ? l.privacyTitle : l.termsTitle;
  const lead = which === 'privacy' ? l.privacyLead : l.termsLead;
  const other = which === 'privacy' ? 'terms' : 'privacy';
  const otherTitle = other === 'privacy' ? l.privacyTitle : l.termsTitle;
  const doc = splitLegal(ctx.legalText[which][ctx.lang]);
  return html`<div class="read-progress" aria-hidden="true"></div>
<section class="page-hero page-hero-legal">
  <div class="container">
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
    <div class="legal-intro">${raw(doc.intro)}</div>
    <div class="legal-actions">
      <a class="text-link" href="${ctx.href(other)}">${l.related}: ${otherTitle}${icon('arrow', 'icon')}</a>
      <button class="btn btn-secondary btn-sm" type="button" data-print hidden>${icon('doc', 'icon btn-icon')}${l.print}</button>
    </div>
  </div>
</section>
<section class="section section-tight legal-section">
  <div class="container legal-layout">
    <aside class="legal-toc">${raw(doc.toc)}</aside>
    <div class="legal-main">
      <article class="legal">
${raw(doc.body)}
      </article>
      <div class="legal-end">
        <div>
          <h2>${l.questions}</h2>
          <p>${l.questionsBody} ${mailLink(ctx)}</p>
        </div>
        <a class="text-link" href="#main">${l.backToTop}</a>
      </div>
    </div>
  </div>
</section>`;
}
