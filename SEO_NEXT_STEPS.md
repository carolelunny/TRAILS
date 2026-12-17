# TRAILS website next steps

## Google Search Console (owner)
- Open https://search.google.com/search-console/ and select the domain property.
- Submit or resubmit sitemap.xml; check processing and page indexing.
- Inspect the homepage, mechanism catalogue, guides, citation page, and a few new mechanism URLs. Request indexing for selected key URLs. Indexing is not guaranteed.
- After 2–4 weeks check impressions, clicks and queries, and inspect any excluded pages. Monitor mobile usability and Core Web Vitals if there is enough data.
- Use https://pagespeed.web.dev/ and https://search.google.com/test/rich-results to test deployed pages. Structured metadata is not a guarantee of rich results.

## External visibility (owner and coauthors)
- LinkedIn website link: already added by Carole. Add a Featured link and share useful case studies.
- Add the canonical website to ORCID, researcher profiles, manuscript/preprint resources where permitted, conference slides and related GitHub repositories.
- Ask coauthors to link to the project where relevant. Submit to credible AI evaluation and evidence synthesis resource directories.

## Blog backlog for the next session (not published)
1. Why LLMs Are Not Fully Reproducible, Even at Temperature Zero
2. Why LLM Accuracy Alone Is Not Enough
3. How to Evaluate the Reliability of Large Language Models
4. LLM-as-a-Judge: Hidden Failures in AI Evaluation
5. What Is the Difference Between LLM Repeatability and Reproducibility?
6. Why Agreement Between AI and Human Assessors Does Not Guarantee Reliability
7. How to Test for Training Data Contamination in LLM Evaluations
8. How to Evaluate AI Tools for Systematic Reviews
9. How Hidden LLM Failures Can Propagate Through Multi-Agent Workflows
10. When Should an AI-Generated Judgement Be Classified as Unverified?

Continue applied paper case studies and LinkedIn versions. Use the taxonomy as the source of scientific claims; distinguish hypotheticals from observed results. Target search terms naturally: AI and LLM technical errors, methodological errors, AI quality assessment, LLM quality checking, reliability, reproducibility, repeatability, evaluation, failure mechanisms and evidence synthesis. Avoid keyword stuffing.

## Updating the site
Run `python scripts/update_sitemap.py` from the repository root after adding or editing indexable pages, and commit the regenerated sitemap along with the HTML. This provides a repeatable generator; automatic triggering on future commits still needs a repository workflow or local build hook.
