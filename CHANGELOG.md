## [4.0.0](https://github.com/madgeek-arc/observatory-ui/compare/3.2.0...4.0.0) (2025-12-23)

### ⚠ BREAKING CHANGES

* incopatible url parameters

*  fix!: change orderField url param to sort ([1bd93e0](https://github.com/madgeek-arc/observatory-ui/commit/1bd93e0a4640ea128ba07967579dbbdb66dfb6a8))

### Features

* Add a post-clean validation step for submitted resources. ([4aaf80c](https://github.com/madgeek-arc/observatory-ui/commit/4aaf80cb74898d748b199c0792f287309ad54c46))
* Add Approve/Reject functionality with alert messages ([9d2c927](https://github.com/madgeek-arc/observatory-ui/commit/9d2c92799abede8384dacab9b8f7deac18b1bfab))
* add divs displaying data for Repositories, Open Science Training, Data Management and FAIR Data ([5a1e5e9](https://github.com/madgeek-arc/observatory-ui/commit/5a1e5e986eff919ea3381689064aad2eefc1cc80))
* add funcionality to side cards and implement read more feature ([5712d89](https://github.com/madgeek-arc/observatory-ui/commit/5712d890761182ae8050ff9741ec71c88e0f4236))
* Add functionality to Citizen Science component including 'read more' feature ([af530f1](https://github.com/madgeek-arc/observatory-ui/commit/af530f121e7f7db391da7bd30a2b1124dda0bdb7))
* add new pages (Repositories, Open Science Training, Open Softwares) and update navigation menu structure ([5995eba](https://github.com/madgeek-arc/observatory-ui/commit/5995eba36e57190f9c63450d6f61cbf7bcb9cd36))
* add SidebarMobileToggleComponent and prepare sidebar components for mobile ([703ec05](https://github.com/madgeek-arc/observatory-ui/commit/703ec0510253d88369034c98f89ca84aede301b1))
* added mobile-only visibility to sidebar-mobile-toggle component ([cff0136](https://github.com/madgeek-arc/observatory-ui/commit/cff0136e2f0c27c39d1b1f84254aca353fb38144))
* Begin implementation of dynamic form model ([724fea8](https://github.com/madgeek-arc/observatory-ui/commit/724fea8175f37dd7a97b2b5b56ffc6665707b094))
* charts in fair data and data management ([c4dfbbd](https://github.com/madgeek-arc/observatory-ui/commit/c4dfbbdf83ee81984efee8d83ab956f40627ff13))
* **citizen-science:** Enable dynamic year selection; stabilizes 0/0 diff calculation in General-R&D-overview component. ([3a16105](https://github.com/madgeek-arc/observatory-ui/commit/3a16105fa10bb3567e7bfc9b6ed2baddef5ada3c))
* color changes for maps and column charts ([07276db](https://github.com/madgeek-arc/observatory-ui/commit/07276db54e7b8772496e55796c65124064dfff6f))
* Complete dynamic form with submission and fix URL links property ([bd5fd49](https://github.com/madgeek-arc/observatory-ui/commit/bd5fd49a2e48474fc212c01a67334b7d9867a3ed))
* complete report section 5 (Services) ([9e6c6b9](https://github.com/madgeek-arc/observatory-ui/commit/9e6c6b994283e91d8f45e71413facd99d2f7c3ee))
* complete report section 6 (Infrastructure) and section 7 (Skills/Training) ([f3b46a1](https://github.com/madgeek-arc/observatory-ui/commit/f3b46a13172869fb711afcbd6fe0208635cf752a))
* complete report section 8 (Assessment) ([1f60d2a](https://github.com/madgeek-arc/observatory-ui/commit/1f60d2acbea2067e7b97df54b74be591992fce96))
* complete report sections 3 (Data) and 4 (Software) ([c5f8772](https://github.com/madgeek-arc/observatory-ui/commit/c5f8772bb489d017f1f8cfbc55168b87047dbadb))
* **components:** pass dynamic year to Open Science Training, Repositories, and Open Software ([e388e0f](https://github.com/madgeek-arc/observatory-ui/commit/e388e0f29d29508e7f64d0a0e1e085b3b9965a9c))
* Corrected the funding info in the footer for the mobile view ([6adc0a4](https://github.com/madgeek-arc/observatory-ui/commit/6adc0a45455567c684f4fc1ef1014656f07be6fc))
* **country-page:** add export report functionality to all components ([ecdedd9](https://github.com/madgeek-arc/observatory-ui/commit/ecdedd9b27a8a8bb5f63004d1f86843bd9ce1625))
* **country-pages.queries:** Ensure all queries dynamically use current and previous year values ([e3979a8](https://github.com/madgeek-arc/observatory-ui/commit/e3979a8a07bd30342d70c769a6c44b1a7d8f2e5e))
* **country-pages:** add page layout structure and sidebar toggle to all components ([095ee59](https://github.com/madgeek-arc/observatory-ui/commit/095ee59b24f596547f352567fd9b0768cc3d0e0d))
* create report for section 9 (Engagement) and section 10 (Total Investments in EOSC and Open Science) ([2e4d44a](https://github.com/madgeek-arc/observatory-ui/commit/2e4d44ace7803e1bfce6c65ccdedad6e07d82267))
* **data-management:** pass dynamic year to component and charts ([5257df8](https://github.com/madgeek-arc/observatory-ui/commit/5257df841d81a2c046dc5bf395744da14d7a790b))
* display data using Highcharts map in report-creation.component.ts ([6fc347f](https://github.com/madgeek-arc/observatory-ui/commit/6fc347fde0cba8969494cf68d8e0bcad38a5d3d1))
* display survey data at OA Publication,Policies, General sections ([a6a0ed0](https://github.com/madgeek-arc/observatory-ui/commit/a6a0ed01c706f874a13bc4d51c5b969387e9e81c))
* **document-edit:** Implement document update functionality and form submission ([f900549](https://github.com/madgeek-arc/observatory-ui/commit/f900549547b9b8c6c821ee81c78fe3d32f93d618))
* **document-edit:** implement FormArray population logic for all arrays ([925be29](https://github.com/madgeek-arc/observatory-ui/commit/925be29a07cd2e24805e5eb0c1f7463e107db8b2))
* **document-edit:** Implement full FormArray ts logic and build html structure ([1d7b732](https://github.com/madgeek-arc/observatory-ui/commit/1d7b732151a00718644a125a1e619bfae05841fa))
* **document-edit:** Implement Reactive Form structure and helpers ([710647e](https://github.com/madgeek-arc/observatory-ui/commit/710647eea6f312bd859aec1337fecd545d256368))
* **document-editor:** Implement Authors FormArray and refactor to FormGroup ([9fc7eb9](https://github.com/madgeek-arc/observatory-ui/commit/9fc7eb9e895556cd952eb48c985fb2c9cc246a99))
* **document-landing.component.html:** Enable Edit button link  on Document Landing page ([16cba5b](https://github.com/madgeek-arc/observatory-ui/commit/16cba5b1b4ff046a0f6e4a7acb553b196e7e7947))
* explore side bar first implementation ([c055af3](https://github.com/madgeek-arc/observatory-ui/commit/c055af3b86c8c8126694c6fdf721859af887248a))
* **fair-data:** make stackedColumnCategories dynamic based on selected year ([c7fc60c](https://github.com/madgeek-arc/observatory-ui/commit/c7fc60ced6b231a720dc92b6e68dd349245bb73b))
* **fair-data:** make year dynamic and changed modelsIds to 2023 and 2024 ([df1a458](https://github.com/madgeek-arc/observatory-ui/commit/df1a45848927ed3472a686780a124e3f133b9582))
* guard for country pages routes ([82bb6e4](https://github.com/madgeek-arc/observatory-ui/commit/82bb6e491ad35b4215b21864cff2502ac5853923))
* **highlight:** add replaceWithHighLighted method to handle array-based highlight fields and getHighlightedField method to enable title, organisations highlight support ([04c6d0d](https://github.com/madgeek-arc/observatory-ui/commit/04c6d0d60c271f657ef7b8d5ea6a11dcbfaaa077))
* **info-card:** add reusable InfoCard component with titleHtml support ([c2bdb66](https://github.com/madgeek-arc/observatory-ui/commit/c2bdb6690a6151afc8fa4f0b28526c203acfee2c))
* New administrator pages. ([4d03e04](https://github.com/madgeek-arc/observatory-ui/commit/4d03e041b2d884728e95ce6806521074208d68fd))
* new chart type at open science by Area -> publications ([3e29904](https://github.com/madgeek-arc/observatory-ui/commit/3e299048ca4653f1727775878c679f38b65ef32f))
* **open-access-publications:** Updated component to use combineLatest on countryCode and  year for automatic updates ([8fbee31](https://github.com/madgeek-arc/observatory-ui/commit/8fbee316e21fcf98ed9085c8b170a0726ea566c1))
* **open-data:** use combineLatest for reactive countryCode and year and ensures charts update aytomatically when either the country or year changes. Added dynamic year parameter to trendOfOpenDataCountry and trendOfOAPublicationsCountry functions. ([516dca7](https://github.com/madgeek-arc/observatory-ui/commit/516dca7a58432ae0b54f375f2019b36b6c3f3c5f))
* pass year dynamically via observable in R&D and Policy Overview charts ([263971f](https://github.com/madgeek-arc/observatory-ui/commit/263971fe5b6170b6c9cf7568ba174eb727f84c12))
* **report-creation:** Implement totalInvestmentsRangeColumnSeries chart logic ([e05ee28](https://github.com/madgeek-arc/observatory-ui/commit/e05ee28db754cdab6296338c08d04e7025cf8de5))
* Resources registry admin pages ([9e7e97e](https://github.com/madgeek-arc/observatory-ui/commit/9e7e97e25ed22ae894d5ab4376dd8fcfb618568c))
* Search and landing pages for resource registry ([59b5dac](https://github.com/madgeek-arc/observatory-ui/commit/59b5dac52fa082861dc02d1178b1d1ac7838770e))
* **search.component:** add smooth scroll to alert message after status update ([3fa7f2d](https://github.com/madgeek-arc/observatory-ui/commit/3fa7f2dc09f1dc8c8276cd2d0fe683fc91f5bf81))
* set colors for noads and external sources ([aabee2a](https://github.com/madgeek-arc/observatory-ui/commit/aabee2a41de7ebc566c64bb0ad1595d1d8f5deb9))
* show sankey demo chart to OS by area at publications section ([79037bc](https://github.com/madgeek-arc/observatory-ui/commit/79037bcef2c1278d908470f55b26855e42eb4a59))
* side menu entries and card component for country pages dashboard ([d7c6503](https://github.com/madgeek-arc/observatory-ui/commit/d7c650314a3c2c4a8c49ce94c673c65bfab83f0d))
* support for xAxis duplication at bar chart ([77797d7](https://github.com/madgeek-arc/observatory-ui/commit/77797d721510e9f7570d299348b838f00e5e9168))
* svg icons for explore side bar ([60642b7](https://github.com/madgeek-arc/observatory-ui/commit/60642b7d83a0ba6d8a1449e8dbbe20efbbd434a2))
* theme update wip ([abd925b](https://github.com/madgeek-arc/observatory-ui/commit/abd925b6d2b093fd3b9769ebb02d2c55febf931a))
* **ui:** make all components responsive across different screen sizes ([b2bcdec](https://github.com/madgeek-arc/observatory-ui/commit/b2bcdecc0aaa38f8324bdc26cd382927e55929ba))
* **ui:** show grey 'commit' icon and grey percentage for 0% in InfoCard ([1fc739e](https://github.com/madgeek-arc/observatory-ui/commit/1fc739e5b0821bac318c9d5094958446e51065f2))
* Update Eosc readiness dashboard with the new side menu component. ([4d788b2](https://github.com/madgeek-arc/observatory-ui/commit/4d788b2beb08d62c5487c376115d21b464889d16))

### Bug Fixes

* add 'files' to location ([bb6bbb4](https://github.com/madgeek-arc/observatory-ui/commit/bb6bbb467543521c0fcf7a9b2e7017166e239183))
* correct mistakes in section 5 (Services) ([1990a0e](https://github.com/madgeek-arc/observatory-ui/commit/1990a0ec115571171e973dcac51f5b538695b246))
* Corrected typo increasesince to increase since throughout document ([2c0ad66](https://github.com/madgeek-arc/observatory-ui/commit/2c0ad663c4b0d6ba69fc7d76ee021f41a2d94e91))
* display correct colors at cards, hide empty cards answers ([85adc0d](https://github.com/madgeek-arc/observatory-ui/commit/85adc0d96fd6c2d89c24b50dd140bd34f5a44354))
* document creation fixes (wording, data mismatch). ([c7cd388](https://github.com/madgeek-arc/observatory-ui/commit/c7cd38859b4b22b482847ec3fc8275be0d4bbaae))
* **fair-data, data-management:** Corrected year comparison range in FAIR Data and Data Management component. ([e4bb1bf](https://github.com/madgeek-arc/observatory-ui/commit/e4bb1bf85f91b8dec264014a7e81cf5c060414b8))
* Ignore string null values ('null') when calculating percetages. ([3eba896](https://github.com/madgeek-arc/observatory-ui/commit/3eba896a9d5229eb48d40b6987d861bb71fc99d5))
* **info-card:** show grey icon and percentage when diff is 0% ([dd78056](https://github.com/madgeek-arc/observatory-ui/commit/dd78056a2240664cab63bfb66eacab4bd25624c7))
* inject DashboardSideMenuService to app.component in order to initialize it early ([07a32bb](https://github.com/madgeek-arc/observatory-ui/commit/07a32bb3e4249745ad7da08b6cf598a394dbea15))
* **matomo:** corrects typo on url ([2899280](https://github.com/madgeek-arc/observatory-ui/commit/289928029513406efe3b5fb09d1137c6a4dc633d))
* **matomo:** replace deprecated matomo configuration ([5d2e7be](https://github.com/madgeek-arc/observatory-ui/commit/5d2e7beb031d5a179a67fdc7acabd4faf4efae2a))
* move info box slightly to the left for categorized map charts, map title changes ([53cff65](https://github.com/madgeek-arc/observatory-ui/commit/53cff656adda901c10e368ad915115c67ac6e2bb))
* open science by area sub navigation list properly displays when navigating to an area section explore side menu ([3b9aa5f](https://github.com/madgeek-arc/observatory-ui/commit/3b9aa5f77ed679303aba231ba7f425bad836a120))
* remove edit & approve buttons from the resources registry search page and a fix in the title of the landing page of the resource ([fd4e1f2](https://github.com/madgeek-arc/observatory-ui/commit/fd4e1f2572193936b7857993a4fdccb160b0683b))
* **report-chart:** correct zero-response handling to prevent undefined outputs ([1c571c4](https://github.com/madgeek-arc/observatory-ui/commit/1c571c49f6d7e318c3f4ed439d3ec419f193fc30))
* Show correct years for chart captions at explore dashboard. ([739f582](https://github.com/madgeek-arc/observatory-ui/commit/739f582567626ad0e181c5e78552d3edcf9a57e1))
* title for section 4.3.2 ([8ecdd1e](https://github.com/madgeek-arc/observatory-ui/commit/8ecdd1ea7364e133546a315a31cd6d64f73212b1))
* uikit import ([a3a4cbe](https://github.com/madgeek-arc/observatory-ui/commit/a3a4cbee937e70216413e6925e4d5cefee99ecf9))
* Various bug fixes for country pages ([19bb7f1](https://github.com/madgeek-arc/observatory-ui/commit/19bb7f15bdb27dde2c028f72b571e04df199b94a))
* Various changes from recommendations ([e5dc474](https://github.com/madgeek-arc/observatory-ui/commit/e5dc4742d53e0dc6f9f8dfef6a5240fc92ba6b8e))

## [4.6.0](https://github.com/madgeek-arc/observatory-ui/compare/4.5.0...4.6.0) (2026-12-18)


### Features

* **app:** show a not-found page for unknown URLs ([15c8e75](https://github.com/madgeek-arc/observatory-ui/commit/15c8e7526d22819cd90ad99f427d0fd478475563))
* **contributions:** redesign the survey responses and stakeholders pages ([c2b3ff8](https://github.com/madgeek-arc/observatory-ui/commit/c2b3ff83892ef7a59118973970d2a5490692f357))
* **country-pages:** use the 2025 survey year from survey-years ([4bf9ce0](https://github.com/madgeek-arc/observatory-ui/commit/4bf9ce083ce3b605e5b901252b173e7c474137d4))
* **country-pages:** use the 2025 survey year from survey-years ([c1b3691](https://github.com/madgeek-arc/observatory-ui/commit/c1b369166df3003dd4ede8a133af92598fe7b41e))
* **explore:** add the 2025 survey year, driven by one list ([6bb63ac](https://github.com/madgeek-arc/observatory-ui/commit/6bb63ac4d88482da1dde191d431e35a82e69e1de))
* **theme:** add avatar labels, square off the active page, bump survey-tool ([9f4b05b](https://github.com/madgeek-arc/observatory-ui/commit/9f4b05b78f911554693d975f6558f93c01995021))
* **theme:** add uk-label-code tile and uk-eyebrow-small, bump survey-tool ([58ba34b](https://github.com/madgeek-arc/observatory-ui/commit/58ba34b51021ec05778a1250f23fc3d4cf591e15))


### Bug Fixes

* **country-pages:** compare the OA shares with the previous year ([fd2182c](https://github.com/madgeek-arc/observatory-ui/commit/fd2182c40a701b01cc46eabf96e0c0b4b1c6826f))
* **country-pages:** show "Open Source Software" instead of "Open Software" ([32f17fd](https://github.com/madgeek-arc/observatory-ui/commit/32f17fd1905461e3b63d24171c338afe85665753))
* **dashboard:** show the page area when the first navigation fails ([963cd6e](https://github.com/madgeek-arc/observatory-ui/commit/963cd6e6f865741ebef747df3e5eec3da0d43228))
* **dashboard:** take the current group from the address ([c227653](https://github.com/madgeek-arc/observatory-ui/commit/c227653a9599aec32e657a12ef70ea29cd32eb64))
* **dev-proxy:** forward all Joomla asset paths used by the iframe pages ([03bc8e7](https://github.com/madgeek-arc/observatory-ui/commit/03bc8e707c81cc9e2775f8980fc0cc65f3b02430))
* **explore:** apply the reviewer's comments on the Explore pages ([43a56ea](https://github.com/madgeek-arc/observatory-ui/commit/43a56ea7ae995c115fab36d7c58f0d296c30d91a))
* **explore:** apply the reviewer's text and year corrections ([77760cd](https://github.com/madgeek-arc/observatory-ui/commit/77760cd84b2fd8a2668a694cb3126658f3a6d5f2))
* **explore:** count survey amounts written like .2 in the sums ([471230d](https://github.com/madgeek-arc/observatory-ui/commit/471230dd66f2c0dae533d2507b403d32e4a16b16))
* **explore:** finish the reviewer's wording fixes ([d2700b3](https://github.com/madgeek-arc/observatory-ui/commit/d2700b30596bfde790af3c559d6c9fb7979e10f0))
* **explore:** put the area card icon and title on the same row ([20909fb](https://github.com/madgeek-arc/observatory-ui/commit/20909fbf5f536df28c7c3e2409b096f25b8a3aa4))
* **explore:** stop the Licensing and Persistent Identifiers menu links from navigating ([77687e3](https://github.com/madgeek-arc/observatory-ui/commit/77687e365602ae5565771dc1d2c93bdaa1293602))
* **footer:** point the country and resource registry links at real pages ([3999c4f](https://github.com/madgeek-arc/observatory-ui/commit/3999c4fb8b80d92f26fb83727657ecd0b87db2d7))
* **nginx:** forward the original client scheme to upstreams ([706acc9](https://github.com/madgeek-arc/observatory-ui/commit/706acc99620162590134c3b0c84a5c0ae1922f1d))
* **resources-registry:** fix status badge and null tooltip ([bc5e73e](https://github.com/madgeek-arc/observatory-ui/commit/bc5e73ea52f3980a63ce44bc1a2707fd85314f01))
* **survey-years:** show the 2024 survey until 2025 data is published ([63d095a](https://github.com/madgeek-arc/observatory-ui/commit/63d095a5fc8433d812f8b43a02f90bd6b9388288))
* **top-menu:** check the privacy policy once per group type ([960656e](https://github.com/madgeek-arc/observatory-ui/commit/960656eca002c9c2c812b95c827fd20910e0d85a))
* use the "Investments in EOSC and Open Science" name on the home card and footer ([c9e3f7d](https://github.com/madgeek-arc/observatory-ui/commit/c9e3f7d434b2e7c3802e1850e1e86ffeb47be586))
* **websocket:** stop reconnecting without a login session or access ([b703ff2](https://github.com/madgeek-arc/observatory-ui/commit/b703ff2a8fba5714ae7e62b3bc6971ba828a6bfc))


### Performance Improvements

* **dashboard:** create a page opened directly only once ([d36f9d4](https://github.com/madgeek-arc/observatory-ui/commit/d36f9d419d6bf5eb26e557ea6adfee7220e20f2a))
* **home:** request page views only when the charts are shown ([f35fe1b](https://github.com/madgeek-arc/observatory-ui/commit/f35fe1b152ce2b04dd1d52479bd5a4c680c7d9f7))
* load survey summaries on the coordinator and administrator pages ([187e9c3](https://github.com/madgeek-arc/observatory-ui/commit/187e9c36e33d7192ad2fcf698a1233be36257080))
* **registry:** request only the facets that documents can be filtered by ([501dc9f](https://github.com/madgeek-arc/observatory-ui/commit/501dc9faf954c6297f51ff91fee1691f4a8cec6e))
* update survey-tool for a faster response history page ([7c8a74c](https://github.com/madgeek-arc/observatory-ui/commit/7c8a74ce53640dd5be9825287ba010ae127235cd))
* update survey-tool for faster My Surveys and survey editor ([46b73ef](https://github.com/madgeek-arc/observatory-ui/commit/46b73ef07f6ec11df2581ae7c7ae61be32c19540))
* update survey-tool to load the answer counts in one request ([00826c7](https://github.com/madgeek-arc/observatory-ui/commit/00826c77be6ea01235748c96b61b88051e7bd1ec))
* update survey-tool to render surveys one subsection at a time ([2ece9ce](https://github.com/madgeek-arc/observatory-ui/commit/2ece9ce75397beea59729292bbe1e46adf8ec22a))

## [4.5.0](https://github.com/madgeek-arc/observatory-ui/compare/4.4.0...4.5.0) (2026-11-03)


### Features

* (administrator-home): create same functionality as the coordinator's one ([e695635](https://github.com/madgeek-arc/observatory-ui/commit/e6956357a13caa78a5a918beba92c81e27b1fdf0))
* add UIKit hook variants for card, label, and button components ([bb643a9](https://github.com/madgeek-arc/observatory-ui/commit/bb643a918b293358fec302ef56c5e0d255afffed))
* **cookies:** add cookie consent banner and gate Matomo analytics ([e4ca3cc](https://github.com/madgeek-arc/observatory-ui/commit/e4ca3ccb16b7db3aabfbdea98cb1609685402a88))
* **cookies:** add cookie consent banner and gate Matomo analytics ([925ac35](https://github.com/madgeek-arc/observatory-ui/commit/925ac35f016060b83f2bded7012254aa50c9f5ae))
* **country-pages-configuration:** add override-mode banner when editing a country ([9fa9cd7](https://github.com/madgeek-arc/observatory-ui/commit/9fa9cd78ab70615a4bf501b0296e62049c18ff96))
* **country-pages-configuration:** add split-view indicator card ([5aafed6](https://github.com/madgeek-arc/observatory-ui/commit/5aafed61512ed596fadf868696dbb537eb025f9f))
* **country-pages-configuration:** scaffold split view and section-level hiding ([9c77900](https://github.com/madgeek-arc/observatory-ui/commit/9c77900200ae27190baf48883645ef1feaea5197))
* **country-pages:** add per-card visibility configuration ([c6de479](https://github.com/madgeek-arc/observatory-ui/commit/c6de479ae4f50ff2e5be7a2332fbd916db8d4008))
* **country-pages:** hide globally-disables indicators on public country pages ([191f722](https://github.com/madgeek-arc/observatory-ui/commit/191f72212852657523a951fa64857fbdfa17720b))
* **data-service:** query questions by year parameter after 2021 ([8f966f4](https://github.com/madgeek-arc/observatory-ui/commit/8f966f49cc4595c78fb3b83cd82108daf83ddc4b))
* **deps:** replace CKEditor 5 (GPL) with TipTap (MIT) ([28bd44f](https://github.com/madgeek-arc/observatory-ui/commit/28bd44f64082116565c8839fc5772c97f7bdea04))
* **deps:** replace CKEditor 5 (GPL) with TipTap (MIT) ([ce3d5d7](https://github.com/madgeek-arc/observatory-ui/commit/ce3d5d74a09cbf8c250a1c579930fca86f4b735f))
* **explore/country-pages:** add feedback button and fix trend calc/units ([1f41b26](https://github.com/madgeek-arc/observatory-ui/commit/1f41b266cd2d44d2181b9222e117641748379509))
* **explore:** add financial strategy map tab to all open science by area components ([376c953](https://github.com/madgeek-arc/observatory-ui/commit/376c9530a3baa2f0fe76d7818dfd4975a7005e90))
* redesign cards, table, modals and notifications with UIkit classes and update submodules ([d4f46bf](https://github.com/madgeek-arc/observatory-ui/commit/d4f46bf6a9d5a2a483c8c51381d666f3d193b87c))
* replace custom classes with uikit classes ([a01231b](https://github.com/madgeek-arc/observatory-ui/commit/a01231bbee6221bb590b91a304e53ebcb7f20b88))
* **report-creation:** add the total invested to the national investments sections ([7445f89](https://github.com/madgeek-arc/observatory-ui/commit/7445f8916342d0d32413c5a6aa8abc58f5c35238))
* **report-creation:** add total invested amount to national investments in publications ([c15f0e3](https://github.com/madgeek-arc/observatory-ui/commit/c15f0e37482c6fe746cd409dbe008f207285f6dd))
* **report-creation:** check the template tags against what the report fills in ([5dca365](https://github.com/madgeek-arc/observatory-ui/commit/5dca3659d3dd62210da2fa8ecfa0fde2c82d06b5))
* **report-creation:** select report year and derive survey years dynamically ([29476ac](https://github.com/madgeek-arc/observatory-ui/commit/29476ac2971bfca0d5af6f9b7752b7262e653236))
* **survey-form:** hide chrome on dynamic form routes and add back navigation ([6b1532d](https://github.com/madgeek-arc/observatory-ui/commit/6b1532d24c2e6fa0562697cc0a0e2b5941e4f29d))
* **theme:** add selectable option row styles ([4740ab1](https://github.com/madgeek-arc/observatory-ui/commit/4740ab1631392afc961e3a3636565279579f7211))
* **theme:** expand EOSC observatory theme ([a71ec95](https://github.com/madgeek-arc/observatory-ui/commit/a71ec955173f2a99b8023c901753cbba1a58ef3d))


### Bug Fixes

* **country-page-configuration:** fix toolbar position ([a85a67f](https://github.com/madgeek-arc/observatory-ui/commit/a85a67f2883b1247afa6dd6f3b745cc9072b3577))
* **country-pages:** correct year index in fair-data left card visibility check ([12f7a0f](https://github.com/madgeek-arc/observatory-ui/commit/12f7a0fe875073fa0ac9ec295078c1441948b572))
* **country-pages:** normalize section spacing across all country page tabs ([96aa843](https://github.com/madgeek-arc/observatory-ui/commit/96aa843f6185048a09032b289299cf915203e0d7))
* **country-pages:** show Europe flag in Global default preview ([ee311ae](https://github.com/madgeek-arc/observatory-ui/commit/ee311ae8d77070ad016d75427834b7223f42504c))
* **country-pages:** use static tints so the policy overview export works ([dd32302](https://github.com/madgeek-arc/observatory-ui/commit/dd3230253344afa89853950262b9cd77385c17d4))
* **deps:** replace vulnerable xmldom with @xmldom/xmldom ([967e149](https://github.com/madgeek-arc/observatory-ui/commit/967e149d92b24894151b1b95ca642e07552e9ce4))
* **deps:** replace vulnerable xmldom with @xmldom/xmldom ([3760171](https://github.com/madgeek-arc/observatory-ui/commit/37601713e8ace5703132777dc9273c8a18df60b7))
* **http:** redirect to home on 403 responses ([ae5dd6f](https://github.com/madgeek-arc/observatory-ui/commit/ae5dd6f3340001c17e7d37a121740d5251814fa2))
* **iframe-loader:** only load same-origin paths ([d4535ee](https://github.com/madgeek-arc/observatory-ui/commit/d4535eea40e1afe7f441eca25f25e96c75445b91))
* **layout:** hide top header on routes that opt out via hasHeader ([72f63c5](https://github.com/madgeek-arc/observatory-ui/commit/72f63c51af97e85bad63cbf2406b19deea710a4c))
* **messaging-system-ui:** bump submodule for Dashboard Improvement recipient fix ([ff1d51e](https://github.com/madgeek-arc/observatory-ui/commit/ff1d51e3b18e8244f3ee17551bdf7919445bd2c0))
* **observatory:** correct trend calculations and adjust config UI styling ([d43467e](https://github.com/madgeek-arc/observatory-ui/commit/d43467e4a7214128b22ca4e28223cadc385cb942))
* **report-creation:** close the numbering gaps in the report template ([76b7001](https://github.com/madgeek-arc/observatory-ui/commit/76b700173a4f5761c9bad8f51c07f9b636963726))
* **report-creation:** fix the "Authors" typo in the report template ([bcc4640](https://github.com/madgeek-arc/observatory-ui/commit/bcc4640284b117a5dd7685f6213028d3c8a39229))
* **report-creation:** keep spaces after template tags in the exported docx ([623f9cb](https://github.com/madgeek-arc/observatory-ui/commit/623f9cbfedfc0105a012a4a6c5d9fb7035ba775e))
* **report-creation:** make pie chart percentages total 100 ([1ca1576](https://github.com/madgeek-arc/observatory-ui/commit/1ca157611c9822fe27f9763a9a5f0feaea3aa23d))
* **report-creation:** remove connecting repositories figures from report template ([248caf5](https://github.com/madgeek-arc/observatory-ui/commit/248caf511edc4d5276b69bf88c29ae769df78280))
* **stats-queries:** send grouped queries as separate requests ([ce0a71d](https://github.com/madgeek-arc/observatory-ui/commit/ce0a71d66a9bb1bcbe7e31a4907328bbd9da0301))
* **survey-tool:** ignore the empty user info emitted before it loads ([13340d5](https://github.com/madgeek-arc/observatory-ui/commit/13340d50174091c098b070714783f57bf728ed9c))

## [4.4.0](https://github.com/madgeek-arc/observatory-ui/compare/4.3.0...4.4.0) (2026-05-21)


### Features

* add support of mentions in comments by updating the submodules ([#115](https://github.com/madgeek-arc/observatory-ui/issues/115)) ([f6b1ea4](https://github.com/madgeek-arc/observatory-ui/commit/f6b1ea4e470806038f70ecfb9ca34299430493f2))
* **coordinator-home:** add analytics section with explore and country page views charts ([fb8a88e](https://github.com/madgeek-arc/observatory-ui/commit/fb8a88e709f4ce3b09864654a8e17b40ec3dfd71))
* **general-R&D-overview:** add news section with grid and slider ([43ad085](https://github.com/madgeek-arc/observatory-ui/commit/43ad0850172ed5f040bea0b10380cc8d80b089f6))
* **general-R&D-overview:** add uk-grid-match to align card and border for better visual ([30ef99d](https://github.com/madgeek-arc/observatory-ui/commit/30ef99d31768d1adc603e8c079bc8dd418397dff))
* **news-and-stories:** add preview modal for news items in actions column ([e112426](https://github.com/madgeek-arc/observatory-ui/commit/e1124261a76836be510abca81e03b0cd1ad2b890))
* **news-and-stories:** add url url and image validator and keyword s… ([3386d94](https://github.com/madgeek-arc/observatory-ui/commit/3386d94fe6d35a5d0e4f8250c1fa1c58d8edd7ea))
* **news-and-stories:** add url url and image validator and keyword search highlights ([c36ac17](https://github.com/madgeek-arc/observatory-ui/commit/c36ac17ade7356d301dd584d7fb0076b61e5e11d))
* **support-page:** add navigation link, pdf assets and bullet color override ([8ac57fa](https://github.com/madgeek-arc/observatory-ui/commit/8ac57fadcf6452ba448fc6574a11ff08ef508f71))


### Bug Fixes

* comment out the first card ([0956674](https://github.com/madgeek-arc/observatory-ui/commit/09566747ba0876d3cf7a89fa1283ef06bd093e62))
* **explore:** add OpenSoftwareVSClosed query and fix open software card, remove broken UI elements ([a288d25](https://github.com/madgeek-arc/observatory-ui/commit/a288d2558fe78d2b651d1f2a6129f134609efc47))
* **explore:** update survey-tool submodule ([94aa04d](https://github.com/madgeek-arc/observatory-ui/commit/94aa04dca19a23702e4eb41bc5cf7488a1f668a4))
* **explore:** update survey-tool submodule ([4917de8](https://github.com/madgeek-arc/observatory-ui/commit/4917de8b371ea7e8b64ad8898bf8de0fcf42d6f8))
* **news-and-stories:** correct pagination after deleting last item on page ([8e38f68](https://github.com/madgeek-arc/observatory-ui/commit/8e38f68bd521174b07bf0e186d9fe05b3e72fd28))
* remove duplicate import - already imported in survey-tool ([c842305](https://github.com/madgeek-arc/observatory-ui/commit/c84230523e907d45a5dbd62dfa24adc7eb0c3cd4))
* **search:** improve search UX with increased debounce and loading sp… ([51ff4bc](https://github.com/madgeek-arc/observatory-ui/commit/51ff4bc7e171af0bbeffc5747204d8cead7c5fba))
* **search:** improve search UX with increased debounce and loading spinner ([7596743](https://github.com/madgeek-arc/observatory-ui/commit/75967434c7e682d03f2aca3c871004d0f0fd82b2))

## [4.3.0](https://github.com/madgeek-arc/observatory-ui/compare/4.2.1...4.3.0) (2026-04-01)


### Features

* retain url navigation inside news iframe ([8ace514](https://github.com/madgeek-arc/observatory-ui/commit/8ace514717dd1c7fce42677ec71f5f1f01d1ac49))
* **stakeholders-home:** Adds history card and pageviews chart to Stakeholder manager dashboard  ([1ca6bde](https://github.com/madgeek-arc/observatory-ui/commit/1ca6bdeb1a04a28fc016ac6be8bb82dad02ef807))


### Bug Fixes

* **resources-registry-search:** replace ViewChild with Subject for ke… ([5af1616](https://github.com/madgeek-arc/observatory-ui/commit/5af1616b93936fd3f4cb0d583f6a3677cf155d01))
* **resources-registry-search:** replace ViewChild with Subject for keyword search. ViewChild crashed because #searchInput was inside [@if](https://github.com/if)(loading) and didn't exist in the DOM on ngOnInit. ([8536661](https://github.com/madgeek-arc/observatory-ui/commit/85366619194cc629337e8ff986013cfab7bf9a6b))
* swap content between cards in stakeholder-home.component.html ([5772788](https://github.com/madgeek-arc/observatory-ui/commit/5772788289f58b88123dff303e54812f792d1715))
* Updates submodule to fix missing class issue ([2359071](https://github.com/madgeek-arc/observatory-ui/commit/2359071b564c30af002afe20c2c0ba36cadd61f5))

## [3.2.0](https://github.com/madgeek-arc/observatory-ui/compare/3.1.0...3.2.0) (2025-07-03)

### Bug Fixes

* display correct colors at cards, hide empty cards answers ([85adc0d](https://github.com/madgeek-arc/observatory-ui/commit/85adc0d96fd6c2d89c24b50dd140bd34f5a44354))
* inject DashboardSideMenuService to app.component in order to initialize it early ([07a32bb](https://github.com/madgeek-arc/observatory-ui/commit/07a32bb3e4249745ad7da08b6cf598a394dbea15))


### Features

* add divs displaying data for Repositories, Open Science Training, Data Management and FAIR Data ([5a1e5e9](https://github.com/madgeek-arc/observatory-ui/commit/5a1e5e986eff919ea3381689064aad2eefc1cc80))
* add funcionality to side cards and implement read more feature ([5712d89](https://github.com/madgeek-arc/observatory-ui/commit/5712d890761182ae8050ff9741ec71c88e0f4236))
* Add functionality to Citizen Science component including 'read more' feature ([af530f1](https://github.com/madgeek-arc/observatory-ui/commit/af530f121e7f7db391da7bd30a2b1124dda0bdb7))
* add new pages (Repositories, Open Science Training, Open Softwares) and update navigation menu structure ([5995eba](https://github.com/madgeek-arc/observatory-ui/commit/5995eba36e57190f9c63450d6f61cbf7bcb9cd36))
* add SidebarMobileToggleComponent and prepare sidebar components for mobile ([703ec05](https://github.com/madgeek-arc/observatory-ui/commit/703ec0510253d88369034c98f89ca84aede301b1))
* added mobile-only visibility to sidebar-mobile-toggle component ([cff0136](https://github.com/madgeek-arc/observatory-ui/commit/cff0136e2f0c27c39d1b1f84254aca353fb38144))
* charts in fair data and data management ([c4dfbbd](https://github.com/madgeek-arc/observatory-ui/commit/c4dfbbdf83ee81984efee8d83ab956f40627ff13))
* Corrected the funding info in the footer for the mobile view ([6adc0a4](https://github.com/madgeek-arc/observatory-ui/commit/6adc0a45455567c684f4fc1ef1014656f07be6fc))
* **country-pages:** add page layout structure and sidebar toggle to all components ([095ee59](https://github.com/madgeek-arc/observatory-ui/commit/095ee59b24f596547f352567fd9b0768cc3d0e0d))
* display survey data at OA Publication,Policies, General sections ([a6a0ed0](https://github.com/madgeek-arc/observatory-ui/commit/a6a0ed01c706f874a13bc4d51c5b969387e9e81c))
* explore side bar first implementation ([c055af3](https://github.com/madgeek-arc/observatory-ui/commit/c055af3b86c8c8126694c6fdf721859af887248a))
* guard for country pages routes ([82bb6e4](https://github.com/madgeek-arc/observatory-ui/commit/82bb6e491ad35b4215b21864cff2502ac5853923))
* svg icons for explore side bar ([60642b7](https://github.com/madgeek-arc/observatory-ui/commit/60642b7d83a0ba6d8a1449e8dbbe20efbbd434a2))
* theme update wip ([abd925b](https://github.com/madgeek-arc/observatory-ui/commit/abd925b6d2b093fd3b9769ebb02d2c55febf931a))

## [3.0.0](https://github.com/madgeek-arc/observatory-ui/compare/2.8.4...3.0.0) (2025-02-14)

### ⚠ BREAKING CHANGES

* incopatible url parameters

*  fix!: change orderField url param to sort ([8b9e086](https://github.com/madgeek-arc/observatory-ui/commit/8b9e086e3a37d4d8b26675b0e4e9164e85faf48f))
