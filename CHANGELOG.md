1.0.4 (WIP)
=================

1.0.3 / 2026-12-21
=================
* [ODRC-128](https://openlmis.atlassian.net/browse/ODRC-128) Transfers between facilities: Transfers, Request Transfer and Reallocate Stock pages under Stock Management (fulfillment-ui 6.3.0-RDC1, `showTransfers` on), with French labels
* [ODRC-175](https://openlmis.atlassian.net/browse/ODRC-175) Upgrade referencedata-ui to 5.7.2-RDC1 (manufacturer management)
* [ODRC-168](https://openlmis.atlassian.net/browse/ODRC-168) Show the requisition code: upgrade requisition-ui to 7.1.2-RDC1
* [ODRC-199](https://openlmis.atlassian.net/browse/ODRC-199) Reports open when a filter value has special characters such as [, & or + (override of report-ui)
* [ODRC-201](https://openlmis.atlassian.net/browse/ODRC-201) Names of the transfer rights (View, Request, Send and Receive transfers) on the role screens, in all five languages
* [ODRC-180](https://openlmis.atlassian.net/browse/ODRC-180) Proof of Delivery view leaves out the Reporting Period for orders without a processing period (transfers, requisition-less orders) instead of showing the raw template text

1.0.2 / 2026-12-11
=================
* [ODRC-158](https://openlmis.atlassian.net/browse/ODRC-158) Proof of Delivery view header French translations
* [ODRC-148](https://openlmis.atlassian.net/browse/ODRC-148) Report dates cannot be later than today
* [ODRC-163](https://openlmis.atlassian.net/browse/ODRC-163) Physical inventory keeps a lot created during a failed save or submit, so it is no longer sent as 'no lot defined'
* [ODRC-167](https://openlmis.atlassian.net/browse/ODRC-167) Upgrade UI modules to OpenLMIS 3.20.2 (reference-ui 5.2.16)
* [ODRC-167](https://openlmis.atlassian.net/browse/ODRC-167) Upgrade UI modules to OpenLMIS 3.20 (reference-ui 5.2.15) and re-apply the RDC overrides
* [ODRC-155](https://openlmis.atlassian.net/browse/ODRC-155) Restrict POD received date to the range between the shipment date and today
* [ODRC-124](https://openlmis.atlassian.net/browse/ODRC-124) Temporary lot management - add lot button in lot list view
* [ODRC-157](https://openlmis.atlassian.net/browse/ODRC-157) Remove the packs/doses suffix from requisition column headers, as in core; add the missing manufacture date translations in the lot modals
* [ODRC-132](https://openlmis.atlassian.net/browse/ODRC-132) Support embedded Superset dashboards
* [ODRC-119](https://openlmis.atlassian.net/browse/ODRC-119) Allow adding a product with quantity 0 in the physical inventory Add Products modal
* [ODRC-158](https://openlmis.atlassian.net/browse/ODRC-158) Show order and shipped quantities in packs and in doses on the shipment and Proof of Delivery views

1.0.1 / 2026-06-26
=================
* [ODRC-116](https://openlmis.atlassian.net/browse/ODRC-116) Display manufacturer column in stock views
* [ODRC-89](https://openlmis.atlassian.net/browse/ODRC-89) Do not allow selecting product with no lot

1.0.0 / 2026-06-09
=================

* Initial release of the rdc ui
* [ODRC-6](https://openlmis.atlassian.net/browse/ODRC-6) Google Analytics GA4 setup
* [ODRC-23](https://openlmis.atlassian.net/browse/ODRC-23) Page DRC branding
* [ODRC-23](https://openlmis.atlassian.net/browse/ODRC-23) Show/hide password - eye icon
* [ODRC-24](https://openlmis.atlassian.net/browse/ODRC-24) Native reports - Report url extended by language parameter
* [ODRC-64](https://openlmis.atlassian.net/browse/ODRC-64) Display Manufactured date in the receive and physical inventory view
* [ODRC-64](https://openlmis.atlassian.net/browse/ODRC-64) Allow user to define manufactureDate on new lot
* [ODRC-64](https://openlmis.atlassian.net/browse/ODRC-64) Make receive view header responsive
* [ODRC-66](https://openlmis.atlassian.net/browse/ODRC-66) Add VVM Status stages
* [ODRC-79](https://openlmis.atlassian.net/browse/ODRC-79) Translate report parameters
* [ODRC-87](https://openlmis.atlassian.net/browse/ODRC-87) Manage PoD change quantity returned to quantity rejected
* [ODRC-89](https://openlmis.atlassian.net/browse/ODRC-89) Hide 'no lot defined' option in add products dropdowns
* [ODRC-90](https://openlmis.atlassian.net/browse/ODRC-90) Remove packs/doses toggle in Manage PoD view
* [ODRC-91](https://openlmis.atlassian.net/browse/ODRC-91) Requisition UI header - display creation date and modification date
* [ODRC-94](https://openlmis.atlassian.net/browse/ODRC-94) Require reason for issue / receive
* [ODRC-100](https://openlmis.atlassian.net/browse/ODRC-100) Dependent filters for jasper reports
* [ODRC-101](https://openlmis.atlassian.net/browse/ODRC-101) Welcome Page UI update - remove status In Route from Orders panel
* [ODRC-106](https://openlmis.atlassian.net/browse/ODRC-106) Geographic level misdisplay trough UI
* [ODRC-108](https://openlmis.atlassian.net/browse/ODRC-108) Requisition headers and tooltips should be translated