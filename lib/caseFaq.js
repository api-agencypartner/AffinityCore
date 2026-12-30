/* Three questions a visitor with the same problem would ask. General advice, not client facts. */
export const CASE_FAQ = {
  'data-optimization-for-system-migration': [
    ['When should data be cleaned in a migration project?', 'Before the move, and on exported data. You can then correct records without touching daily work, and the new system starts without old mistakes. Plan the cleaning as its own phase with its own end date, because it usually takes longer than the technical transfer.'],
    ['Which records should we not migrate?', 'Leave out exact duplicates, records without any activity for years and test entries, unless the law requires you to keep them. Store them in a readable archive so that questions can still be answered later. Every record you leave behind is one that nobody has to check.'],
    ['How do we know that the migration was successful?', 'Agree the checks before the move: the number of records for each type, totals for important amounts and a sample that people compare by hand. If the old and new systems give the same answers, the move is complete. If not, the list of differences shows what to correct first.'],
  ],
  'compliance-transparency-with-advanced-analytics': [
    ['What is Open Payments data?', 'It is a public database run by the US Centers for Medicare and Medicaid Services. Drug and device companies report payments they make to physicians and teaching hospitals, such as speaking fees, meals and research support. Compliance teams use it to compare their own records with what was reported.'],
    ['Can the same method be used for our own data?', 'Yes. The steps are the same for contracts, licenses, expenses or access records: bring the sources to one structure, connect them, define limits with the compliance team and let the system mark what crosses them. A person still decides what each mark means.'],
    ['How do you avoid too many false alarms?', 'Start with a few clear limits and review the results together for some weeks. A limit that marks half of all records helps nobody. We adjust it until the list is short enough to work through and still contains the cases that matter.'],
  ],
  'surgical-supply-chain-optimization-spend-analytics': [
    ['How can the same item have different prices?', 'Contracts are signed at different times, for different facilities or volumes. The same product also appears under several names and item numbers, so nobody sees both prices together. Once the catalogs are matched, the differences become a simple list.'],
    ['Which data do we need for spend analytics?', 'Purchase orders or invoices with item, vendor, price, quantity, date and facility are enough to begin. Contract prices, stock levels and expiry dates make the picture more complete and can be added in a second step.'],
    ['How long until the first savings are visible?', 'Price differences and items close to expiry can be listed as soon as the catalogs are matched. Whether that becomes a saving depends on what happens next, such as a talk with a vendor or a transfer between facilities. The dashboard shows both.'],
  ],
  'pharmacy-inventory-forecasting': [
    ['How much history does a stock forecast need?', 'Twelve months is a good minimum, because it contains every season once. With less history you can still calculate weeks of cover, which already prevents many shortages. Two or three years make seasonal patterns more reliable.'],
    ['What about items that are used rarely?', 'Averages do not work well for an item that is needed twice a year. For these we recommend a fixed minimum stock, chosen by the people who know how urgent the item is. The report can treat both groups differently.'],
    ['Does the forecast place orders automatically?', 'It can prepare them, but it should not send them alone. In this project the report suggested item, amount and date, and the purchasing process approved the order. A person can then react to things the data cannot know, such as a recall.'],
  ],
  'product-data-management-efficiency': [
    ['Why is it risky to delete outdated products?', 'A product is connected to orders, stock, prices and reports. Deleting it in one system can break the others. It is safer to block new orders first, use up or move the stock, and then set the product to inactive in every connected system.'],
    ['How do you get 80 product owners to answer?', 'Make the answer easy. Each owner receives only their own products, a clear question and a date. We follow up, record each decision and show progress in one list. Most delays come from unclear requests, not from unwilling people.'],
    ['What does 99% accuracy mean?', 'It means that 99 of 100 checked records had no error against the agreed rules. The number is only useful if the rules and the size of the sample are written down. We agree both before the work begins.'],
  ],
  'optimizing-healthcare-inventory-distribution': [
    ['What causes a distribution backlog?', 'Often it is missing information, not missing people. A request without a certificate, a code or an approval waits, is sent back and waits again. If you count how often requests are returned and why, you usually find two or three causes behind most of the queue.'],
    ['How can a small team clear a backlog quickly?', 'Sort before you start. Requests with complete data go first, because they release stock at once. The rest is grouped by what is missing, so one question can solve many cases. A fixed team that only does this work is faster than many people who do it between other tasks.'],
    ['How do we stop the backlog from coming back?', 'Correct the first step. Required fields, a short checklist and an automatic check at entry prevent most returns. Then watch one number every week: how many requests were approved the first time.'],
  ],
  'healthcare-data-management-optimization': [
    ['What is a managed data team?', 'It is a group of data specialists from an outside company who work as part of your department. They use your systems and follow your rules, while the provider handles hiring, training and replacement. You decide on priorities.'],
    ['How is this different from hiring contractors?', 'Contractors are single people whom you have to find, train and lead. A managed team arrives with a lead, written routines and quality checks. If somebody leaves, the knowledge stays in the team.'],
    ['Is it safe to give an outside team access?', 'It can be, if access is limited to the task, every person has a named account and all changes are logged. If protected health information is involved, HIPAA requires a business associate agreement before the work starts.'],
  ],
};
