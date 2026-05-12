# Graph Report - .  (2026-05-12)

## Corpus Check
- Large corpus: 368 files · ~401,540 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder, or use --no-semantic to run AST-only.

## Summary
- 1395 nodes · 2393 edges · 83 communities (68 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.91)
- Token cost: 3,200 input · 1,850 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Auth Session & Layout|Auth Session & Layout]]
- [[_COMMUNITY_Auth Actions & OAuth|Auth Actions & OAuth]]
- [[_COMMUNITY_Account Settings|Account Settings]]
- [[_COMMUNITY_Artisan Profile & Portfolio|Artisan Profile & Portfolio]]
- [[_COMMUNITY_Client Reviews|Client Reviews]]
- [[_COMMUNITY_Help & Support|Help & Support]]
- [[_COMMUNITY_Partner Onboarding|Partner Onboarding]]
- [[_COMMUNITY_Artisan Services|Artisan Services]]
- [[_COMMUNITY_Real-time Chat|Real-time Chat]]
- [[_COMMUNITY_Artisan Verification|Artisan Verification]]
- [[_COMMUNITY_Public Artisan Profile|Public Artisan Profile]]
- [[_COMMUNITY_Reservations UI|Reservations UI]]
- [[_COMMUNITY_User Profile|User Profile]]
- [[_COMMUNITY_Artisan Statistics|Artisan Statistics]]
- [[_COMMUNITY_Favorites & Booking|Favorites & Booking]]
- [[_COMMUNITY_Artisan Calendar|Artisan Calendar]]
- [[_COMMUNITY_Messaging UI|Messaging UI]]
- [[_COMMUNITY_Homepage Categories|Homepage Categories]]
- [[_COMMUNITY_Service Imagery|Service Imagery]]
- [[_COMMUNITY_Service Icons Set|Service Icons Set]]
- [[_COMMUNITY_Artisan Notifications|Artisan Notifications]]
- [[_COMMUNITY_Client Purchase History|Client Purchase History]]
- [[_COMMUNITY_Artisan Quotes|Artisan Quotes]]
- [[_COMMUNITY_Artisan History|Artisan History]]
- [[_COMMUNITY_Artisan Directory Nav|Artisan Directory Nav]]
- [[_COMMUNITY_Category & Favorites UI|Category & Favorites UI]]
- [[_COMMUNITY_Artisans Listing|Artisans Listing]]
- [[_COMMUNITY_Message Formatting|Message Formatting]]
- [[_COMMUNITY_Payment Management|Payment Management]]
- [[_COMMUNITY_Dispute Resolution|Dispute Resolution]]
- [[_COMMUNITY_Chat State Management|Chat State Management]]
- [[_COMMUNITY_Artisan Wallet|Artisan Wallet]]
- [[_COMMUNITY_OAuth Callback|OAuth Callback]]
- [[_COMMUNITY_Artisan Card Data|Artisan Card Data]]
- [[_COMMUNITY_Site Footer Links|Site Footer Links]]
- [[_COMMUNITY_Homepage Content|Homepage Content]]
- [[_COMMUNITY_API Error Handling|API Error Handling]]
- [[_COMMUNITY_API Client Core|API Client Core]]
- [[_COMMUNITY_Navigation Progress|Navigation Progress]]
- [[_COMMUNITY_Client Referral|Client Referral]]
- [[_COMMUNITY_Hero & Background Images|Hero & Background Images]]
- [[_COMMUNITY_About Page|About Page]]
- [[_COMMUNITY_Artisan Identity|Artisan Identity]]
- [[_COMMUNITY_Artisan Showcase|Artisan Showcase]]
- [[_COMMUNITY_Partner Reservations|Partner Reservations]]
- [[_COMMUNITY_Auth Registration|Auth Registration]]
- [[_COMMUNITY_Service Page|Service Page]]
- [[_COMMUNITY_Chat User Helpers|Chat User Helpers]]
- [[_COMMUNITY_Invoice History|Invoice History]]
- [[_COMMUNITY_Invoices Table|Invoices Table]]
- [[_COMMUNITY_Homepage Testimonials|Homepage Testimonials]]
- [[_COMMUNITY_Quote Requests|Quote Requests]]
- [[_COMMUNITY_Reservation Details|Reservation Details]]
- [[_COMMUNITY_Stats Metric Cards|Stats Metric Cards]]
- [[_COMMUNITY_Auth Login Assets|Auth Login Assets]]
- [[_COMMUNITY_Service Tiling Assets|Service Tiling Assets]]
- [[_COMMUNITY_About Testimonial Avatars|About Testimonial Avatars]]
- [[_COMMUNITY_Sentry Edge Config|Sentry Edge Config]]
- [[_COMMUNITY_Artisan Pricing Card|Artisan Pricing Card]]
- [[_COMMUNITY_Sentry API Route|Sentry API Route]]
- [[_COMMUNITY_App Root Layout|App Root Layout]]
- [[_COMMUNITY_Role Label Helpers|Role Label Helpers]]
- [[_COMMUNITY_Sentry Example Page|Sentry Example Page]]
- [[_COMMUNITY_Artisan Info Card|Artisan Info Card]]
- [[_COMMUNITY_Artisan Profile Header|Artisan Profile Header]]
- [[_COMMUNITY_ESLint Config|ESLint Config]]
- [[_COMMUNITY_Tailwind Config|Tailwind Config]]
- [[_COMMUNITY_Next.js Config|Next.js Config]]
- [[_COMMUNITY_PostCSS Config|PostCSS Config]]

## God Nodes (most connected - your core abstractions)
1. `APIClient` - 49 edges
2. `getStaticAssetUrl()` - 31 edges
3. `cn()` - 29 edges
4. `Siana Pro - Home Services Marketplace Platform` - 22 edges
5. `useSessionUser()` - 19 edges
6. `PublicArtisan` - 18 edges
7. `PublicCategory` - 17 edges
8. `getUserDisplayName()` - 17 edges
9. `getUserAvatarUrl()` - 14 edges
10. `getUserAvatarFallbackUrl()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Siana Pro - Home Services Marketplace Platform` --uses_asset--> `Login Page - Worker/Artisan Portrait`  [INFERRED]
  README.md → public/login.png
- `Siana Pro - Home Services Marketplace Platform` --uses_asset--> `Home/House Icon (UI navigation icon)`  [INFERRED]
  README.md → public/Icon_1.png
- `Siana Pro - Home Services Marketplace Platform` --uses_asset--> `Briefcase/Job Icon (UI navigation icon)`  [INFERRED]
  README.md → public/Icon.png
- `Siana Pro - Home Services Marketplace Platform` --has_brand_asset--> `Siana Pro Logo Symbol (blue shape, standalone)`  [INFERRED]
  README.md → public/Container.png
- `Siana Pro - Home Services Marketplace Platform` --has_brand_asset--> `Siana Pro Orange Logo Mark`  [INFERRED]
  README.md → public/logo.png

## Hyperedges (group relationships)
- **he_siana_pro_service_imagery** — accueil_service_electricite, accueil_service_plomberie, accueil_service_renovation, accueil_service_climatisation, servicep_vitrerie, servicep_ramonnage, servicep_plombier, servicep_couverture, servicep_jardinier, servicep_charpente, servicep_serrurerie [INFERRED 0.95]
- **he_siana_pro_brand_assets** — logo_orange_symbol, container_logo_symbol, container1_siana_pro_logo_text, artisan_logo_tools_icon, logo_register_tools [INFERRED 0.85]
- **he_auth_flow_assets** — login_worker_image, logo_register_tools, verifier_verified_badge [INFERRED 0.75]
- **Service promotional photo set - all JPG images in Service-P represent distinct construction/renovation services offered by Siana Pro** — service_maconnerie_jpg, service_bricolage_jpg, service_peinture_jpg, service_isolation_jpg, service_platrerie_jpg, service_chauffage_jpg, service_carrelage_jpg, service_etancheite_jpg [INFERRED 0.95]
- **Service icon set - all SVG icons in Service-P/icons form a unified blue-on-white icon set for the service category UI** — icon_bricolage_svg, icon_jardinage_svg, icon_climatisation_svg, icon_serrurerie_svg, icon_menuiserie_svg, icon_couverture_svg, icon_etancheite_svg, icon_plomberie_svg, icon_vitrerie_svg, icon_maconnerie_svg, icon_peinture_svg, icon_chauffage_svg, icon_charpente_svg, icon_ramonnage_svg [INFERRED 0.95]
- **Roofing-related services cluster - couverture, étanchéité and charpente icons all relate to roof/structure work** — icon_couverture_svg, icon_etancheite_svg, icon_charpente_svg [INFERRED 0.85]

## Communities (83 total, 15 thin omitted)

### Community 0 - "Auth Session & Layout"
Cohesion: 0.05
Nodes (64): AuthLayout(), AccountModeContext, AccountModeSetterContext, SessionUserContext, SessionUserProvider(), SessionUserSetterContext, useAccountMode(), useSessionUser() (+56 more)

### Community 1 - "Auth Actions & OAuth"
Cohesion: 0.05
Nodes (53): getFacebookOAuthUrlAction(), getGoogleOAuthUrlAction(), loginAction(), logoutAction(), logoutAndRedirect(), refreshSessionAction(), registerAction(), verifyTurnstile() (+45 more)

### Community 2 - "Account Settings"
Cohesion: 0.05
Nodes (36): AccountSecurityCardProps, DangerZoneCardProps, NotificationPreferencesCardProps, RegionalDisplayCardProps, SubscriptionCardProps, FeedbackState, ParametresPageContent(), ActionResponse (+28 more)

### Community 3 - "Artisan Profile & Portfolio"
Cohesion: 0.06
Nodes (32): EspaceArtisanShell(), EspaceArtisanShellProps, FALLBACK_PORTFOLIO, fallbackAvatar(), ProfilPageContent(), safeArray(), toPercentLabel(), iconByKey (+24 more)

### Community 4 - "Client Reviews"
Cohesion: 0.08
Nodes (25): AvisEditorModalProps, AvisPageContent(), AvisReviewCard(), AvisReviewCardProps, AvisSidebarProps, AvisSidebarStats, AvisToolbarProps, FILTER_OPTIONS (+17 more)

### Community 5 - "Help & Support"
Cohesion: 0.07
Nodes (20): AidePageContent(), Props, Props, Props, Props, AideCategory, AideFaqItem, AideStat (+12 more)

### Community 6 - "Partner Onboarding"
Cohesion: 0.06
Nodes (21): BecomePartnerPageContent(), StatusBadgeProps, GallerySectionProps, ImageUploadFieldProps, PortfolioUploadFieldProps, PublicInfoSectionProps, UpdateField, VerificationDocsSectionProps (+13 more)

### Community 7 - "Artisan Services"
Cohesion: 0.07
Nodes (27): normalizeTextKey(), ServicesContainerProps, SkillIcon(), SkillIconProps, SwitchButtonProps, ServicesNavbarProps, ServicesPageContent(), ServicesSidebarProps (+19 more)

### Community 8 - "Real-time Chat"
Cohesion: 0.1
Nodes (34): applyPresenceToConversation(), applyReceiptStatusToMessages(), buildChatWebSocketUrl(), dedupeConversations(), getBrowserAccessToken(), getConversationActivityAt(), getConversationSemanticKey(), getMessagePreview() (+26 more)

### Community 9 - "Artisan Verification"
Cohesion: 0.08
Nodes (21): statusToClasses(), statusToLabel(), toHumanFileSize(), VerificationStatus, VerificationB3PageContent(), VerificationContainerProps, statusIconMap, VerificationNavbar() (+13 more)

### Community 10 - "Public Artisan Profile"
Cohesion: 0.07
Nodes (19): ArtisanPortfolioSectionProps, ArtisanProfileBreadcrumbProps, ArtisanProfileEmptyStateProps, BookingSidebarProps, getInitial(), ReviewsPanel(), ReviewsPanelProps, ArtisanPricing (+11 more)

### Community 11 - "Reservations UI"
Cohesion: 0.08
Nodes (19): capitalize(), formatDateLabel(), formatRelative(), ReservationCard(), ReservationCardProps, serviceTitle(), statusMeta(), ReservationEditModalProps (+11 more)

### Community 12 - "User Profile"
Cohesion: 0.08
Nodes (20): useSetSessionUser(), AvatarUploaderProps, ProfileForm(), ProfileFormProps, splitNames(), ProfilePageContent(), NAV_ITEMS, Props (+12 more)

### Community 13 - "Artisan Statistics"
Cohesion: 0.11
Nodes (15): formatNumberWithSpaces(), formatPercentage(), StatistiqueHeader(), StatistiquePageContent(), StatistiquePerformanceSidebarProps, StatistiqueRevenueChartProps, StatistiqueTopServicesProps, artisanStatistiqueKeys (+7 more)

### Community 14 - "Favorites & Booking"
Cohesion: 0.1
Nodes (16): BookingModalProps, FavorisNavbar(), FavorisNavbarProps, FavorisPageContent(), FavorisPageContentProps, SORT_OPTIONS, FavoritesFiltersDrawerProps, RATING_OPTIONS (+8 more)

### Community 15 - "Artisan Calendar"
Cohesion: 0.09
Nodes (15): CalendrierEvent, CalendrierEventCard(), CalendrierEventCardProps, formatDate(), CalendrierEventsList(), CalendrierEventsListProps, dateKey(), MONTH_LABELS (+7 more)

### Community 16 - "Messaging UI"
Cohesion: 0.1
Nodes (16): ARTISAN_THEME, ChatTheme, isArtisanRole(), normalizeRole(), resolveChatTheme(), resolveClientChatTheme(), USER_THEME, UserLike (+8 more)

### Community 17 - "Homepage Categories"
Cohesion: 0.13
Nodes (20): buildDisplayCategories(), buildFeaturedCards(), CategoriesSection(), CATEGORY_ORDER, DisplayCategory, FeaturedCard, ICON_THEMES, categoryIcons (+12 more)

### Community 18 - "Service Imagery"
Cohesion: 0.09
Nodes (26): Homepage Hero - Smiling Handyman with Tools, Service Climatisation - Outdoor Nature Scene (placeholder), Service Electricite - Electrician at Work, Service Plomberie - Plumbing Fixture Illustration, Service Renovation - Interior Room with Mirror and Plants, Artisan Role Icon (crossed tools, blue background), Siana Pro Logo with Text (brand lockup), Siana Pro Logo Symbol (blue shape, standalone) (+18 more)

### Community 19 - "Service Icons Set"
Cohesion: 0.16
Nodes (24): Bricolage service icon - wrench and screwdriver crossed, blue on white rounded-rectangle background with drop shadow, service category icon, Charpente service icon - triangular roof truss / A-frame outline with cross-beam detail, blue on white rounded-rectangle background, timber framing service category icon, Chauffage service icon - radiator with top and bottom horizontal bars and a central valve circle, blue on white rounded-rectangle background, heating service category icon, Climatisation service icon - four-pointed radial/asterisk snowflake pattern, blue on white rounded-rectangle background, air-conditioning service category icon, Couverture service icon - house roof/gable triangle outline with base, blue on white rounded-rectangle background, roofing service category icon, Icon design system - all icons share: blue (#0F49BD) on white rounded-rectangle (rx=8) background with drop shadow, consistent style for service category UI, Étanchéité service icon - house roof/gable outline with a waterproofing drip/wave stroke detail, blue on white rounded-rectangle background, waterproofing service category icon, Jardinage service icon - four-petal flower / plant pattern in a square frame, blue on white rounded-rectangle background, gardening service category icon (+16 more)

### Community 20 - "Artisan Notifications"
Cohesion: 0.1
Nodes (12): NotificationHeaderProps, formatDate(), NotificationItemCard(), NotificationItemCardProps, NotificationListProps, NotificationPageContent(), NotificationItem, NOTIFICATIONS_KEY (+4 more)

### Community 21 - "Client Purchase History"
Cohesion: 0.11
Nodes (14): FiltersDraft, getSummaryYear(), InvoiceHistoryItem, InvoiceListResponse, InvoicePartner, InvoiceSummary, InvoiceSummaryResponse, parseYearFromDate() (+6 more)

### Community 22 - "Artisan Quotes"
Cohesion: 0.13
Nodes (11): PartnerQuotesPageContent(), QuoteFlashBannerProps, QuoteTabsProps, tabLabels, isEditing(), isEliminated(), isNewQuote(), PartnerOrdersResponse (+3 more)

### Community 23 - "Artisan History"
Cohesion: 0.12
Nodes (10): HistoriqueHeaderProps, HistoriquePageContent(), HistoriqueCustomer, HistoriqueRow, HistoriqueTableProps, DEFAULT_SUMMARY, HistoriqueSummary, OrdersResponse (+2 more)

### Community 24 - "Artisan Directory Nav"
Cohesion: 0.16
Nodes (14): ArtisanProfileNavbar(), NAV_LINKS, ArtisansBreadcrumb(), ArtisansFooter(), entrepriseLinks, fallbackServiceLinks, supportLinks, BrandLogo() (+6 more)

### Community 25 - "Category & Favorites UI"
Cohesion: 0.13
Nodes (11): CategoryCardProps, FavorisFooterProps, FiltersSidebarProps, RATING_OPTIONS, MobileFiltersSheetProps, ArtisanFilters, PublicCategory, PublicPricing (+3 more)

### Community 26 - "Artisans Listing"
Cohesion: 0.16
Nodes (12): SORT_OPTIONS, ArtisansPageInner(), ArtisansTopControlsProps, SortOption, ArtisanSortMode, filtersFromSearchParams(), useArtisans(), UseArtisansReturn (+4 more)

### Community 27 - "Message Formatting"
Cohesion: 0.19
Nodes (15): formatConversationTime(), formatDayLabel(), formatPresenceLabel(), getConversationContext(), getConversationTitle(), isOwnMessage(), ConversationThread(), ConversationThreadProps (+7 more)

### Community 28 - "Payment Management"
Cohesion: 0.15
Nodes (7): PaiementPageContent(), PaymentMethodModalProps, PaymentMethodsPanelProps, PaymentMethodFormValues, usePaiement(), PaymentMethodType, SavedPaymentMethod

### Community 29 - "Dispute Resolution"
Cohesion: 0.15
Nodes (6): LitigesPageContent(), LitigeData, LitigeMessage, LitigeTimelineStep, QUERY_KEY, useArtisanLitiges()

### Community 30 - "Chat State Management"
Cohesion: 0.19
Nodes (13): ConnectionState, upsertConversation(), SetState, useChatConversations(), UseChatConversationsParams, useChatMessaging(), useChatRealtime(), getErrorMessage() (+5 more)

### Community 31 - "Artisan Wallet"
Cohesion: 0.13
Nodes (6): PortfeuilBalanceCardsProps, PortfeuilPageContent(), PortfeuilTransactionsTableProps, OrdersResponse, QUERY_KEY, useArtisanPortfeuil()

### Community 32 - "OAuth Callback"
Cohesion: 0.21
Nodes (14): buildCookieOptions(), buildOAuthCallbackUrl(), decodeBase64Url(), exchangeOAuthCode(), GET(), getHostname(), getRedirectFromState(), isLocalHost() (+6 more)

### Community 33 - "Artisan Card Data"
Cohesion: 0.14
Nodes (9): ArtisanCardData, getFallbackDescription(), mapArtisanToCardData(), ArtisanCardProps, ArtisansResults(), ArtisansResultsProps, getResultsLayout(), PaginationProps (+1 more)

### Community 34 - "Site Footer Links"
Cohesion: 0.17
Nodes (10): AboutFooter(), entrepriseLinks, legalLinks, entrepriseLinks, fallbackServiceLinks, supportLinks, fetchCategories(), useFetchCategories() (+2 more)

### Community 35 - "Homepage Content"
Cohesion: 0.13
Nodes (6): steps, features, entrepriseLinks, fallbackServiceLinks, Footer(), supportLinks

### Community 36 - "API Error Handling"
Cohesion: 0.18
Nodes (9): SingleResponse, ApiClientError, Params, RequestParams, ReturnData, getDefaultPaymentMethodId(), listPaymentMethods(), PaymentMethodsResponse (+1 more)

### Community 38 - "Navigation Progress"
Cohesion: 0.14
Nodes (5): NavigationProgressContext, NavigationProgressContextValue, EASE_SMOOTH, PageTransitionProviderProps, pageVariants

### Community 39 - "Client Referral"
Cohesion: 0.22
Nodes (8): formatMoney(), ParrainagePageContent(), statusLabel(), fetchReferralDashboard(), ReferralDashboardApiResponse, ReferralDashboard, ReferralInviteItem, ReferralStatus

### Community 40 - "Hero & Background Images"
Cohesion: 0.22
Nodes (10): AboutHero(), HeroSection(), getStaticBackgroundImage(), SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton (+2 more)

### Community 42 - "Artisan Identity"
Cohesion: 0.2
Nodes (8): ArtisanAboutSection(), ArtisanAboutSectionProps, buildInsuranceCopy(), ArtisanIdentityCardProps, FavoriteArtisanCard(), FavoriteArtisanCardProps, getSpecialtyTheme(), PublicArtisan

### Community 43 - "Artisan Showcase"
Cohesion: 0.2
Nodes (5): ApiListResponse, AVATAR_COLORS, CARD_SPECIALTY_ACCENTS, getAvatarColor(), hashString()

### Community 44 - "Partner Reservations"
Cohesion: 0.22
Nodes (5): PartnerReservationsPageContent(), OrdersResponse, QUERY_KEY, usePartnerReservations(), ReservationOrder

### Community 45 - "Auth Registration"
Cohesion: 0.18
Nodes (4): metadata, Logo(), NAV_LINKS, Navbar()

### Community 46 - "Service Page"
Cohesion: 0.22
Nodes (3): ServicesHeroProps, ServicesPageClient(), useServicesCatalog()

### Community 47 - "Chat User Helpers"
Cohesion: 0.42
Nodes (8): formatMessageTime(), getChatUserAvatarUrl(), getChatUserDisplayName(), pickFirst(), resolveChatMediaUrl(), toAbsoluteUrl(), MessageBubble(), MessageBubbleProps

### Community 48 - "Invoice History"
Cohesion: 0.28
Nodes (3): FacturesHistoryPageContent(), formatAmount(), pageItems()

### Community 49 - "Invoices Table"
Cohesion: 0.29
Nodes (4): FacturesTable(), FacturesTableProps, pageItems(), FactureRow

### Community 50 - "Homepage Testimonials"
Cohesion: 0.25
Nodes (3): ApiListResponse, cities, PublicTestimonial

### Community 51 - "Quote Requests"
Cohesion: 0.43
Nodes (6): getUrgency(), initialsFromName(), quoteMedia(), QuoteRequestCard(), QuoteRequestCardProps, QuoteOfferInput

### Community 52 - "Reservation Details"
Cohesion: 0.38
Nodes (3): useReservationDetails(), formatDate(), ReservationDetailsInner()

### Community 55 - "Service Tiling Assets"
Cohesion: 0.73
Nodes (6): Tiling Service Icon (SVG) - grid of tiles pattern in blue (#0F49BD) on white rounded card, represents floor/wall tiling services, Electricity Service Icon (SVG) - lightning bolt symbol in blue (#0F49BD) on white rounded card, drop shadow, represents electrical services, Insulation Service Icon (SVG) - layered horizontal bands with semi-transparent fill in blue (#0F49BD) on white rounded card, represents thermal/acoustic insulation services, Plastering Service Icon (SVG) - bucket/container shape with horizontal lines in blue (#0F49BD) on white rounded card, represents plastering/plasterwork services, Service-P Icons Directory - collection of blue-on-white rounded card SVG service icons, Result/Flame SVG Icon - teardrop/flame shape in deep blue, created with imagetracer.js, likely used as a result or quality indicator badge

### Community 56 - "About Testimonial Avatars"
Cohesion: 0.6
Nodes (5): Professional headshot of a smiling blonde woman in a navy blouse against a light background - used as a testimonial or team member avatar on the About page, Professional photo of a young man with glasses and curly hair, wearing a denim shirt, writing at a desk - used as a testimonial or team member avatar on the About page, A Propos (About) Page Assets Directory - images for the About section of the site, Construction worker on scaffolding painting a blue brick wall with a roller - stock photo used in the About page to illustrate renovation/construction work, Closing double quotation mark icon in solid dark blue - decorative typographic element used to frame testimonial quotes on the About page

### Community 61 - "Role Label Helpers"
Cohesion: 0.67
Nodes (3): getRoleLabel(), ProfileNavBar(), ProfileNavBarProps

## Ambiguous Edges - Review These
- `Result/Flame SVG Icon - teardrop/flame shape in deep blue, created with imagetracer.js, likely used as a result or quality indicator badge` → `Service-P Icons Directory - collection of blue-on-white rounded card SVG service icons`  [AMBIGUOUS]
  public/svg/result.svg · relation: potentially_used_as_service_result_badge

## Knowledge Gaps
- **347 isolated node(s):** `eslintConfig`, `config`, `nextConfig`, `config`, `config` (+342 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Result/Flame SVG Icon - teardrop/flame shape in deep blue, created with imagetracer.js, likely used as a result or quality indicator badge` and `Service-P Icons Directory - collection of blue-on-white rounded card SVG service icons`?**
  _Edge tagged AMBIGUOUS (relation: potentially_used_as_service_result_badge) - confidence is low._
- **Why does `APIClient` connect `API Client Core` to `Auth Actions & OAuth`, `Account Settings`, `Artisan Profile & Portfolio`, `Client Reviews`, `Help & Support`, `Partner Onboarding`, `Artisan Services`, `Real-time Chat`, `Artisan Verification`, `Public Artisan Profile`, `Reservations UI`, `User Profile`, `Artisan Statistics`, `Favorites & Booking`, `Artisan Calendar`, `Homepage Categories`, `Artisan Notifications`, `Client Purchase History`, `Artisan Quotes`, `Artisan History`, `Artisans Listing`, `Dispute Resolution`, `Chat State Management`, `Artisan Wallet`, `Site Footer Links`, `API Error Handling`, `Client Referral`, `Artisan Showcase`, `Partner Reservations`, `Homepage Testimonials`?**
  _High betweenness centrality (0.256) - this node is a cross-community bridge._
- **Why does `getStaticAssetUrl()` connect `Artisan Directory Nav` to `Auth Session & Layout`, `Site Footer Links`, `Homepage Content`, `Hero & Background Images`, `About Page`, `Reservations UI`, `Auth Registration`, `Favorites & Booking`, `Homepage Categories`, `Auth Login Assets`, `App Root Layout`, `Role Label Helpers`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Why does `api` connect `OAuth Callback` to `Auth Session & Layout`, `Real-time Chat`, `API Error Handling`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `Siana Pro - Home Services Marketplace Platform` (e.g. with `Siana Pro - Next.js Project` and `Login Page - Worker/Artisan Portrait`) actually correct?**
  _`Siana Pro - Home Services Marketplace Platform` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `eslintConfig`, `config`, `nextConfig` to the rest of the system?**
  _347 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Auth Session & Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._