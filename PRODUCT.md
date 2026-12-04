# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS (user's explicit request). No build step, no server. Data for admin features is kept in the browser's localStorage (user-confirmed).

## Users

Primary: parents of school-age children (mainly secondary and high-school students, THCS/THPT) in Vietnam who are worried about their child's emotional state, behaviour, study pressure, or relationships, and are looking for a qualified school-psychology counsellor to talk to. They usually arrive anxious, often on a phone, and need to judge quickly whether this expert is trustworthy before leaving contact details.

Secondary: students who reach out on their own; teachers/schools (not a primary target).

Internal: the counsellor or an assistant who publishes blog posts and reviews incoming consultation requests in an admin area.

## Product Purpose

A website for a school-psychology counselling practice. It introduces the expert (qualifications, experience), explains the counselling services, shares psychology knowledge through a blog, and turns visitors into consultation requests via a registration form and quick-contact channels (Zalo, Messenger, hotline). Success: a worried parent understands who the expert is and what help is available, and either submits the form or contacts directly.

## Positioning

Open decision. No differentiating claim has been confirmed yet; do not invent one.

## Operating Context

- Visitors browse mostly on mobile, often in Vietnamese-language search or via links shared in Zalo/Facebook groups.
- The consultation form collects: full name, phone number, email, who the counselling is for (đối tượng tư vấn), and the issue needing support.
- Quick contact: Zalo, Messenger, hotline — reachable from every page.
- Admin: create/edit/delete blog posts; view, update status, and delete consultation requests. Runs client-side with localStorage; the login is a demo gate only, not real security.

## Capabilities and Constraints

- Language: Vietnamese.
- Pages (project root, clean URLs: /, /gioi-thieu, /dich-vu, /blog, /bai-viet?id=, /dang-ky, /admin; `vercel.json` cleanUrls). Expert introduction, services, blog (list + article), consultation registration, admin.
- No backend: form submissions do not leave the browser. Real delivery (e.g. Google Sheets, Formspree, email) is an undecided future integration.
- Sensitive subject matter (children's mental health): privacy wording around the form matters.

## Brand Commitments

Working name "Góc Lắng Nghe" (placeholder, not confirmed). Visual layout follows the user-supplied reference ytuongviet.org.vn (blue #1a6cad top bar / nav / footer, Kanit headings, Bitter body, centred uppercase section titles between rules, blue stats band, form card with blue top border, floating contact buttons). Only layout, colours and type are borrowed; no logo, photos, copy or partner logos from the reference.

## Evidence on Hand

None. The user chose sample data: expert name, degrees, years of experience, hotline number, Zalo and Messenger links, blog posts are all **placeholders** to be replaced. Never present placeholder credentials, testimonials, statistics, or client counts as real; mark them clearly in the handoff. No photographs supplied.

## Product Principles

1. Trust before conversion: credentials and process are visible before the form asks for anything.
2. Calm, never alarmist: speak to worried parents without fear-selling or diagnosis.
3. One step to a human: a contact channel is always one tap away.
4. Privacy is stated, not implied.

## Accessibility & Inclusion

Readable for parents of all ages on low-end phones: generous body size, strong contrast, large tap targets, full Vietnamese diacritics support in chosen fonts.
