# Legacy workbook import

The original XLSX files remain the source of record. The importer stages rows from eight sheets across seven workbooks and creates a review CSV with workbook, sheet, row, stable candidate ID, review reason and attached source count. It reads full research sheets in preference to parallel shortlists where available. It skips documentation tabs and brings forward reserve candidates for review.

| Workbook | Selected sheets | Source mapping |
| --- | --- | --- |
| Aryan | Founder Research | Inline source, website and profile URLs |
| Bhoomik | Research Details | Source IDs joined to the Sources tab and inline URLs |
| Kunal | New 3 Founders | Inline source and profile URLs |
| Muskan S | Research Details, Reserve Founders | Source IDs joined to the Sources tab and inline URLs |
| Rishabh | Founder shortlist | Inline source and profile URLs |
| Sameeksha | Sheet1 | Source URLs in the relevance/source column and profile URLs |
| Vikram | Sheet1 | Inline URLs in recognised evidence columns |

Rows with missing or invalid identities are reported. Repeated names are flagged for manual identity review. Candidate records are private. Source links in the workbooks establish provenance for review, and their claims remain unverified. The importer does not copy contact columns or publish them. Composite cells may require manual parsing before publication.

The published seed set is separately checked against iStart Rajasthan, AIC-MUJ and RVCF. A reviewer must verify identity, affiliation and any proposed public claims before promoting a legacy candidate.
