(function (global) {
  'use strict';

  var STORAGE_KEY = 'xyh5-lang';

  var dictionaries = {
    'zh-Hant': {
      langSwitchLabel: `切換語言`,
      pageTitleIndex: `WhaleSpeed - 法律條款`,
      pageTitlePrivacy: `隱私政策 - WhaleSpeed`,
      pageTitleTerms: `用戶協議 - WhaleSpeed`,
      subtitleIndex: `曲率引擎國際有限公司 · 法律條款`,
      subtitlePrivacy: `WhaleSpeed · 隱私政策`,
      subtitleTerms: `WhaleSpeed · 用戶協議`,
      navOverview: `概覽`,
      navPrivacy: `隱私政策`,
      navTerms: `用戶協議`,
      metaApp: `應用程式`,
      metaOperator: `營運主體`,
      metaEffective: `生效日期`,
      metaUpdated: `更新日期`,
      dateValue: `2026 年 12 月 28 日`,
      privacyEffectiveDate: `2026 年 12 月 18 日`,
      privacyDate: `2026 年 12 月 28 日`,
      companyName: `曲率引擎國際有限公司`,
      footerRights: `保留所有權利。`,
      footerContactLabel: `聯絡郵箱：`,
      footerPhoneLabel: `聯絡電話：`,
      footerViewPrivacy: `查看隱私政策`,
      footerViewTerms: `查看用戶協議`,
      footerBackOverview: `返回概覽`,
      toc: `目錄`,
      backTopAria: `返回頂部`,
      entryPrivacyTitle: `隱私政策`,
      entryPrivacyDesc: `我們如何收集、使用、儲存和保護您的資訊`,
      entryTermsTitle: `用戶協議`,
      entryTermsDesc: `使用本服務前請閱讀並同意的條款與條件`,
      privacyNote: `本政策說明 WhaleSpeed（以下簡稱「本應用程式」）如何處理您的資訊。本應用程式提供帳號登入、帳號註銷、VPN 網路連接、節點選擇、裝置列表、使用統計、意見回饋與版本檢查等功能。我們不記錄使用者的瀏覽活動或通訊內容，但會在您同意後處理有限的連線品質遙測——由於上傳請求使用已驗證的工作階段，這些遙測可能與您的帳號產生關聯；另會分開處理可能包含 IP 子網級（/24）資訊、且仍可能與技術請求紀錄建立關聯的技術診斷紀錄。本版本不提供會員頁、訂閱或 App 內購買功能。`,
      termsNote: `歡迎使用 WhaleSpeed。請在使用前仔細閱讀並理解本協議。下載、安裝或使用本應用程式，即表示您已閱讀並同意遵守本協議及《隱私政策》。如不同意，請停止使用。`,

      privacyTocList: `<li><a href="#s1">我們收集的資訊</a></li>
        <li><a href="#s2">VPN 連線與網路資料</a></li>
        <li><a href="#s3">我們如何使用資訊</a></li>
        <li><a href="#s4">權限與裝置能力</a></li>
        <li><a href="#s5">資訊的儲存與安全</a></li>
        <li><a href="#s6">技術日誌與資料保留</a></li>
        <li><a href="#s7">基礎設施與雲端託管</a></li>
        <li><a href="#s8">第三方資料共享</a></li>
        <li><a href="#s9">帳號登入、登出與註銷</a></li>
        <li><a href="#s10">隱私政策彈窗與同意狀態</a></li>
        <li><a href="#s11">裝置列表、意見回饋與版本檢查</a></li>
        <li><a href="#s12">您的權利</a></li>
        <li><a href="#s13">兒童隱私</a></li>
        <li><a href="#s14">政策更新與聯絡我們</a></li>`,

      privacyS1: `<h2>1. 我們收集的資訊</h2>
        <h3>1.1 裝置識別碼</h3>
        <p><strong>安裝識別碼與訪客帳號</strong></p>
        <p>首次啟動時，本應用程式會產生一個唯一的安裝識別碼（installId）並儲存在系統鑰匙圈中，用於識別應用程式的安裝實例，並支援訪客帳號註冊、帳號連續性維護與裝置管理。</p>
        <p>此安裝識別碼本身不會直接揭示您的真實身份。但在您的訪客帳號存續期間，它可能與您的訪客帳號及相關服務紀錄建立關聯。</p>
        <p>當您提出帳號註銷時，我們會使相關的使用者 ID（User ID）失效，並移除該使用者 ID 與安裝識別碼之間的關聯。安裝識別碼本身可能基於裝置層級識別與服務連續性而保留，但將不再與已註銷的使用者 ID 建立關聯，也不會用於恢復該已註銷帳號。</p>
        <p>若您在帳號註銷後以同一電子郵件地址重新註冊，將會建立一個全新的使用者 ID。新帳號會被視為獨立帳號，不會自動恢復已註銷的帳號或其相關紀錄。</p>
        <h3>1.2 帳號與登入資訊</h3>
        <p>本版本提供遊客登入與電子郵件註冊登入。您提交的電子郵件地址與密碼會透過加密連線傳輸至我們的主控伺服器，用於身份驗證與帳號管理。伺服器端僅以安全雜湊（hash）形式保存密碼，不以明文保存；經您同意後，您的登入密碼亦可保存於本機 iOS 系統鑰匙圈，以支援重新登入。我們不會出售您的電子郵件地址、密碼或相關帳號資訊，亦不會將其提供給第三方用於獨立商業目的。為提供必要的伺服器託管與技術服務，相關基礎設施服務商可能在其職責範圍內接觸必要的技術資訊，但我們不會授權其將該等資訊用於獨立廣告、行銷、使用者輪廓分析或無關的商業目的。服務商仍可能依其服務條款及適用法律，為運作、保護與維護託管及網路服務而處理有限的基礎設施與維運中繼資料。登入狀態與電子郵件地址另儲存於裝置本機偏好設定，存取權杖、刷新權杖、使用者 ID 與裝置 ID 儲存於 iOS 系統鑰匙圈。我們不會在日誌中列印密碼、權杖或其他憑證。</p>
        <h3>1.3 網路連線、使用統計與遙測</h3>
        <p>為提供線路選擇、用量統計與服務品質監控，本應用程式會在本機記錄連線時刻、斷開時刻、使用時長、所選伺服器節點、協定類型、連線狀態與流量統計。經您同意後，有限的連線品質統計資料會上傳至我們的伺服器；由於上傳請求使用已驗證的工作階段憑證，這些統計資料可能與您的使用者帳號建立關聯。上傳內容包括統計時間窗口、節點標識、協定、連線成功或失敗、握手延遲、往返延遲、斷線次數、錯誤代碼、上行與下行位元組數。</p>
        <p>這些技術統計資料僅用於連線效能監控、服務診斷與營運維護。不包含瀏覽歷史、造訪的網站地址、DNS 查詢內容，或解密後的通訊內容。</p>
        <p><strong>遙測與帳號關聯</strong></p>
        <p>經您同意後，WhaleSpeed 會定期上傳有限的 VPN 連線事件與連線品質指標至我們的伺服器。</p>
        <p>遙測內容可能包含連線發起事件、連線與斷線狀態、連線時長、VPN 節點標識、連線延遲、往返延遲、斷線次數、技術錯誤代碼以及彙總流量統計。</p>
        <p>遙測請求本身不包含使用者 ID、電子郵件地址、裝置 UUID、安裝識別碼或 IP 位址。然而，上傳請求會使用已驗證的工作階段憑證來授權請求，因此在我們的伺服器上，該遙測可能會與相關的使用者帳號產生關聯。</p>
        <p>我們使用這些資訊進行 VPN 服務營運、連線品質監控、技術排查、服務可靠性維護與基礎設施效能管理，不會用於跨應用程式廣告或追蹤。</p>
        <h3>1.4 服務端下發的設定資訊</h3>
        <p>本應用程式會從服務端取得客戶端設定（包含服務節點位址、連接埠、協定類型等），並在本地驗證簽章與完整性後使用。設定內容不在本頁面公開，也不包含您的個人身分資訊。</p>
        <h3>1.5 同意狀態與本機偏好</h3>
        <p>我們會在本機保存您對隱私政策與連線前告知的同意狀態，以及語言等偏好設定。這些狀態僅用於控制功能流程，不包含瀏覽歷史或通訊內容。</p>
        <h3>1.6 VPN 使用期間的資料分類</h3>
        <table>
          <thead><tr><th>資料類型</th><th>處理方式</th><th>保留期限</th></tr></thead>
          <tbody>
            <tr><td>使用者瀏覽歷史</td><td>不記錄</td><td>不適用</td></tr>
            <tr><td>使用者造訪的網站地址</td><td>不記錄</td><td>不適用</td></tr>
            <tr><td>DNS 查詢內容</td><td>不記錄</td><td>不適用</td></tr>
            <tr><td>解密後的通訊內容</td><td>不收集、不保存</td><td>不適用</td></tr>
            <tr><td>登入憑證與帳號識別碼</td><td>Keychain / 本機偏好設定</td><td>登出、註銷或憑證失效時清理</td></tr>
            <tr><td>VPN 連線狀態</td><td>本機記錄</td><td>依本政策所述期限</td></tr>
            <tr><td>連線時間、時長</td><td>本機記錄</td><td>依本政策所述期限</td></tr>
            <tr><td>節點、協定、延遲</td><td>本機記錄，部分遙測經同意後上傳</td><td>依本政策所述期限</td></tr>
            <tr><td>上下行流量統計</td><td>本機記錄，部分統計經同意後上傳</td><td>依本政策所述期限</td></tr>
            <tr><td>技術診斷資料（IP /24 網段及路徑去重）</td><td>經技術去重處理；仍可能與技術請求紀錄建立關聯</td><td>最多 30 天</td></tr>
            <tr><td>遙測明細</td><td>技術運行統計</td><td>最多 7 天</td></tr>
            <tr><td>遙測彙總</td><td>聚合統計</td><td>最多 90 天</td></tr>
            <tr><td>本機執行日誌（記憶體，最多 3,000 條）</td><td>僅存於裝置，不自動上傳</td><td>本次執行期間</td></tr>
            <tr><td>本機錯誤日誌檔（除錯模式）</td><td>僅存於裝置，不自動上傳</td><td>最多 7 天</td></tr>
            <tr><td>雲端服務商基礎設施維運日誌</td><td>由服務商依其條款及適用法律管理</td><td>依服務商政策</td></tr>
          </tbody>
        </table>
        <p>IP /24 網段去重不等於完全匿名化。因此，我們將此類資料表述為「IP 子網級去重技術診斷資料」，而非完全匿名資料。</p>`,

      privacyS2: `<h2>2. VPN 連線與網路資料</h2>
        <p>本應用程式透過加密網路隧道提供 VPN 連線服務。</p>
        <p>當 VPN 連線啟用時，系統會處理建立、維持及操作 VPN 連線所需的網路封包與技術路由資訊。</p>
        <p>我們不會故意收集、記錄或保留使用者的瀏覽歷史、造訪的網站、DNS 查詢紀錄或通訊內容。</p>
        <p>我們不會檢查或保留解密後的使用者通訊，也不會建立使用者瀏覽活動的紀錄。</p>
        <p>我們的 VPN 伺服器僅為提供使用者要求的 VPN 連線服務而處理網路流量。我們不會將 VPN 流量內容或瀏覽活動用於廣告、行為分析或無關的行銷目的。</p>
        <p>在您同意後，下列有限技術資訊可能為了服務運作與維護而被處理或上傳：</p>
        <ul>
          <li>與後端通訊所需的技術請求資訊；</li>
          <li>用於故障排查的錯誤與異常請求資訊；</li>
          <li>節點標識、協定、連線結果、握手延遲、往返延遲、斷線次數與錯誤代碼；</li>
          <li>上行與下行位元組數等聚合流量統計。</li>
        </ul>
        <p>上述第 1.3 節所述的連線品質遙測與伺服器端技術診斷是兩類不同的資料：連線品質遙測經您同意後上傳，其請求本體不包含 IP 位址；除此之外，我們的伺服器可能會處理有限的技術診斷資訊，包含 IP 位址子網（/24）與請求路徑，用於請求去重、安全防護、故障排查與服務維護。這類技術診斷資訊獨立於第 1.3 節的遙測本體，遙測本體本身不含 IP 位址。</p>
        <p>這些技術紀錄不會故意包含使用者的瀏覽歷史、造訪的網站地址或通訊內容。</p>`,

      privacyS3: `<h2>3. 我們如何使用資訊</h2>
        <p>我們僅將上述資訊用於以下目的：</p>
        <ul>
          <li>提供遊客登入、電子郵件登入、令牌刷新、登出與帳號註銷；</li>
          <li>提供、建立、維持及最佳化 VPN 連線與網路連線；</li>
          <li>向您下發可用的網路節點設定，並建立、維持和切換 VPN 連線；</li>
          <li>測量各節點網路延遲，為選路和介面顯示提供依據；</li>
          <li>在本機統計連線時長、流量與使用事件，產生使用統計頁面；</li>
          <li>顯示裝置列表、處理意見回饋、檢查應用程式版本；</li>
          <li>進行故障排查、保障服務安全，並以彙總遙測資料進行容量規劃；</li>
          <li>保存您對隱私政策與連線前告知的同意狀態，以控制相關功能流程。</li>
        </ul>
        <p>我們不會將上述資訊用於未經您同意的其他用途。</p>`,

      privacyS4: `<h2>4. 權限與裝置能力</h2>
        <p>為實現網路連接最佳化功能，本應用程式會申請以下系統權限或能力：</p>
        <ul>
          <li><strong>網路擴充（Packet Tunnel Provider）</strong>：建立 VPN 隧道，將網路流量依設定轉發；隧道由系統 NetworkExtension 程序持有，應用程式退出不會自動中斷。</li>
          <li><strong>App Group 共享儲存</strong>：在應用程式與網路擴充之間共享設定與狀態，路徑為 <code>group.com.xinyao.whalespeed</code>。</li>
          <li><strong>通知權限</strong>：如需向您提示連線狀態或異常，會請求通知權限；您可在系統設定中關閉。</li>
          <li><strong>本機網路存取</strong>：用於偵測網路狀態與節點連通性。</li>
        </ul>
        <p>您可以隨時在 iOS「設定」中撤銷相關權限，但撤銷後相應功能可能無法使用。</p>`,

      privacyS5: `<h2>5. 資訊的儲存與安全</h2>
        <ul>
          <li>裝置識別碼、存取權杖、刷新權杖與使用者 ID 儲存於 iOS 系統鑰匙圈（Keychain），使用系統提供的存取控制保護；經您同意後，登入密碼亦可保存於本機 Keychain；伺服器端則僅以安全雜湊形式保存密碼，不以明文保存。</li>
          <li>電子郵件地址、登入狀態、隱私同意狀態與語言偏好儲存於裝置本機偏好設定。</li>
          <li>設定快取、連線工作階段紀錄、使用事件與待上傳遙測資料儲存於 App Group 容器內的本機檔案與 SQLite 資料庫。</li>
          <li>VPN 流量透過加密隧道傳輸。我們不會在 VPN 伺服器上保存解密後的使用者通訊內容。</li>
          <li>業務請求透過 HTTPS 傳輸，使用系統憑證驗證；用戶端設定另經簽章與完整性驗證。我們不會接受未經驗證的服務端設定。</li>
          <li>我們不啟用流量鏡像、VPN 存取日誌匯出，亦不透過託管服務商啟用第三方日誌管理服務。</li>
          <li>日誌中保留 requestId 便於排障，但不列印密碼、權杖、裝置 ID、UUID 或其他憑證。</li>
        </ul>
        <p>儘管我們採取上述措施，網際網路傳輸與裝置儲存無法保證絕對安全。請妥善保管您的裝置，避免越獄或被安裝惡意軟體。</p>`,

      privacyS6: `<h2>6. 技術日誌與資料保留</h2>
        <p>我們盡量減少技術資訊的收集與保留：</p>
        <ol>
          <li><strong>技術診斷紀錄</strong>：異常請求與服務錯誤紀錄使用 IP 子網（/24）及請求路徑去重，最多保留 30 天，僅用於故障排查與服務維護。</li>
          <li><strong>遙測明細</strong>：最多保留 7 天，用於監控服務效能及診斷營運問題。</li>
          <li><strong>遙測彙總</strong>：最多保留 90 天，用於服務效能分析與基礎設施容量規劃。</li>
          <li><strong>本機執行日誌</strong>：保存於裝置記憶體中，最多 3,000 條，僅供您在本機查看、複製或清除，不會自動上傳。</li>
          <li><strong>本機錯誤日誌檔</strong>：若除錯模式下暫時寫入本機檔案，用於故障排查，最久保留 7 天後清除；一般使用模式下並不會長期持久化。</li>
          <li><strong>待上傳遙測</strong>：成功上傳或收到無效回應（例如參數錯誤或未授權）後刪除；暫時性網路或伺服器失敗會保留於本機資料庫，以便下次有可用網路時重試。目前沒有設定待上傳遙測的最長保留期限；在符合上述刪除條件或相關本機 App 資料以其他方式被清除之前，該資料可能持續保留。</li>
          <li><strong>本機連線與使用紀錄</strong>：保存於本機資料庫，用於使用統計；卸載應用程式時通常隨 App 資料移除，但 Keychain 中的識別碼與憑證可能繼續保留。</li>
        </ol>
        <p>我們不會故意保留 VPN 瀏覽活動、造訪的網站地址或使用者通訊內容。</p>
        <p>上述保留期限僅適用於已列明具體期限的資料類別。待上傳遙測依前述獨立的重試與刪除流程處理，目前沒有固定的最長保留期限。適用法律另有要求者除外。</p>`,

      privacyS7: `<h2>7. 基礎設施與雲端託管</h2>
        <p>WhaleSpeed 使用雲端基礎設施來操作控制面服務與 VPN 伺服器節點。</p>
        <p>控制面基礎設施：雨云（RainYun，廣州潤雨科技有限公司）KVM 雲端主機，位於美國加州洛杉磯。</p>
        <p>VPN 伺服器基礎設施：雨云（RainYun，廣州潤雨科技有限公司）KVM 雲端主機，位於德國。</p>
        <p>RainYun 為我們的控制面服務與 VPN 伺服器節點提供虛擬機器託管與網路連線基礎設施。</p>
        <p>RainYun 僅作為我們的基礎設施託管與網路連線提供者。其不參與 WhaleSpeed 的 VPN 服務營運、使用者驗證或應用程式層級的商業邏輯，亦不管理使用者的應用程式帳號或憑證。</p>
        <p>作為底層基礎設施提供者，RainYun 可能對虛擬機器環境及底層網路基礎設施具備技術層級的管理能力。在正常網路運作期間，特定網路傳輸中繼資料（例如來源與目的 IP 位址、連線時間戳記與流量）在技術上可能被觀察到。</p>
        <p>VPN 流量透過使用者裝置與 VPN 伺服器之間的加密隧道傳輸。我們不授權 RainYun 檢查、擷取或使用解密後的使用者通訊。我們未設定流量鏡像或第三方 VPN 流量日誌匯出。</p>
        <p>託管服務商維護的基礎設施與平台維運日誌，依其自身服務條款及適用法律管理。</p>
        <p>我們設定自身系統以最小化資料收集與保留。我們不會故意在 VPN 伺服器上保存使用者的瀏覽歷史、造訪的網站地址、DNS 查詢歷史或通訊內容。</p>`,

      privacyS8: `<h2>8. 第三方資料共享</h2>
        <p>我們不出售使用者資料，亦不將使用者資料提供給第三方用於獨立廣告、行銷、使用者輪廓分析或其他獨立商業目的。雲端服務供應商依基礎設施託管職責處理必要的技術資訊。我們不授權基礎設施提供者將使用者資料用於其自身獨立的廣告、行銷、輪廓分析或無關商業目的。</p>
        <p>雨云（RainYun，廣州潤雨科技有限公司）是我們的雲端基礎設施提供者，同時負責託管於美國洛杉磯的控制面服務與託管於德國的 VPN 伺服器節點。</p>
        <p>作為託管與網路連線服務的必要運作，RainYun 可能依其自身服務條款及適用法律，獨立處理有限的基礎設施與維運中繼資料，以運作、保護與維護其託管及網路服務。</p>
        <p>由於其底層基礎設施管理能力，RainYun 在正常基礎設施運作期間，技術上可能觀察到有限的網路傳輸中繼資料，包括來源與目的 IP 位址、連線時間戳記與流量。</p>
        <p>我們不會向 RainYun 提供使用者的瀏覽歷史、造訪的網站地址、DNS 查詢歷史、解密後的通訊內容或 VPN 活動日誌，供其獨立使用。</p>
        <p>我們不設定流量鏡像，亦不授權第三方匯出 VPN 流量日誌。託管服務商自行維護的任何基礎設施維運日誌，依其服務條款及適用法律管理。</p>
        <p>本版本不包含第三方廣告 SDK，不啟用 IDFA、廣告追蹤或跨應用程式追蹤。我們不會出售您的個人資訊，亦不會將您的資訊提供給第三方用於獨立廣告、行銷或其他獨立商業目的。</p>`,

      privacyS9: `<h2>9. 帳號登入、登出與註銷</h2>
        <p>本版本提供遊客登入與電子郵件登入。登入請求會攜帶安裝識別碼、平台類型與應用程式版本；電子郵件登入另攜帶您輸入的電子郵件地址與密碼。登入成功後，服務端會回傳存取權杖、刷新權杖、裝置 ID 與使用者 ID。</p>
        <p>您可以在設定中登出。登出會使目前服務端令牌失效，清除本機電子郵件與密碼，並重新建立遊客登入狀態。登出不等於帳號註銷。</p>
        <p>您可以依應用程式提供的帳號註銷流程或使用下方聯絡方式提出帳號註銷請求。我們會在驗證身分後刪除或匿名化與帳號相關的個人資料及帳號紀錄；依法必須保留的紀錄除外。帳號註銷完成後，原電子郵件地址與已註銷使用者 ID 之間的關聯會從伺服器刪除，該帳號亦無法再登入。</p>
        <p><strong>帳號註銷與識別碼保留</strong></p>
        <p>當帳號註銷請求完成時：</p>
        <ul>
          <li>相關的使用者 ID（User ID）將被標記為已註銷、失效。</li>
          <li>伺服器會移除安裝識別碼與已註銷使用者 ID 之間的關聯。</li>
<li>伺服器會刪除原電子郵件地址與已註銷使用者 ID 之間的關聯。</li>
          <li>安裝識別碼本身可能基於裝置層級識別與服務連續性而單獨保留。</li>
          <li>與已註銷帳號相關的帳號資訊與個人資料，將依本政策所述的保留要求進行刪除或處理。</li>
          <li>以同一電子郵件地址重新註冊將建立新的使用者 ID，不會恢復先前已註銷的帳號。</li>
        </ul>
        <p>保留安裝識別碼並不代表已註銷的使用者 ID 或已註銷帳號被重新啟用。</p>`,

      privacyS10: `<h2>10. 隱私政策彈窗與同意狀態</h2>
        <p>本版本在首次啟動時顯示隱私政策彈窗，要求您閱讀並選擇同意或不同意。若您不同意，我們不會啟動需要同意的游客登入、版本檢查與遙測上報。</p>
        <p>在首次建立 VPN 連線前，應用程式會顯示連線隱私告知。若您不同意，我們不會建立 VPN 連線。</p>
        <p>您的同意狀態僅保存在裝置本機偏好設定，不會上傳至服務端。您可以透過下方聯絡郵箱隨時撤回對選擇性遙測上傳的同意；撤回後，應用程式會停止收集與上傳依賴您同意的遙測。先前已上傳的紀錄，將依本政策所述的保留期限與刪除流程處理；撤回前已於本機排隊、但尚未成功上傳的遙測，將不會再發送。</p>`,

      privacyS11: `<h2>11. 裝置列表、意見回饋與版本檢查</h2>
        <p><strong>裝置列表</strong>：為協助您查看帳號下的裝置，我們會向服務端請求裝置 ID、平台、裝置型號、應用程式版本、狀態、最後上線時間與是否為目前裝置。這些裝置紀錄與您的帳號關聯，用於顯示與管理連結到您帳號的裝置，不會用於廣告或跨應用程式追蹤。本版本無刪除單一裝置的功能。</p>
        <p><strong>意見回饋</strong>：意見回饋頁面的輸入內容僅在本機校驗與顯示，不會自動上傳至服務端。如您希望我們收到回饋，請使用下方聯絡方式。</p>
        <p><strong>版本檢查</strong>：我們會處理應用程式版本號、建置號與平台類型，以判斷是否需要更新，並可跳轉至 App Store。此過程不收集通訊內容或瀏覽活動。</p>
        <p><strong>本機日誌</strong>：本機日誌保存在記憶體中，最多保留 3000 條，僅供您在本機查看、複製或清除，不會自動上傳。</p>`,

      privacyS12: `<h2>12. 您的權利</h2>
        <p>您可以：</p>
        <ul>
          <li>登出目前帳號，或依本政策第 9 章提出帳號註銷請求；</li>
          <li>在系統設定中撤銷通知、本機網路等權限；</li>
          <li>要求存取、更正或刪除我們持有的與您相關的資訊，或撤回同意；</li>
          <li>在我們可合理將技術診斷或遙測紀錄與您的裝置或帳號建立關聯時，要求刪除該等紀錄；</li>
          <li>要求清除儲存在 iOS Keychain 中持續存在的裝置識別碼；</li>
          <li>透過下方隱私諮詢與聯絡管道提出資料刪除請求或隱私問題。</li>
        </ul>
        <p>我們將在驗證您的身分後，於合理期限內處理您的請求。</p>`,

      privacyS13: `<h2>13. 兒童隱私</h2>
        <p>本應用程式不面向未滿 14 歲的兒童，也不會有意收集兒童的個人資訊。若我們發現誤收集了兒童資訊，會盡快刪除。監護人如發現兒童提供了個人資訊，請透過下方方式聯繫我們。</p>`,

      privacyS14: `<h2>14. 政策更新與聯絡我們</h2>
        <p>我們可能因功能調整或法律要求更新本政策。更新後的版本會在應用程式內或透過本頁面公布，並標註更新日期。重大變更我們會以適當方式另行提示。</p>
        <p>如您對本政策有任何疑問、意見、投訴或資料刪除請求，請聯繫：</p>
        <div class="contact-box">
          曲率引擎國際有限公司<br>
          Curvature Engine International Limited<br>
          郵箱：<a href="mailto:qlyqguoji.service@gmail.com">qlyqguoji.service@gmail.com</a><br>
          電話：<a href="tel:+85257630643">+852 57630643</a><br>
          註冊地址：香港
        </div>
        <p style="margin-top:10px">我們會在收到郵件後盡快回覆。</p>`,

      termsTocList: `<li><a href="#s1">服務說明</a></li>
<li><a href="#s2">帳號與登入</a></li>
<li><a href="#s3">使用規則</a></li>
<li><a href="#s4">網路與裝置要求</a></li>
<li><a href="#s5">智慧財產權</a></li>
<li><a href="#s6">免責聲明</a></li>
<li><a href="#s7">服務變更與終止</a></li>
<li><a href="#s8">爭議解決與其他</a></li>
<li><a href="#s9">聯絡我們</a></li>`,

      termsS1: `<h2>1. 服務說明</h2>
<p>1.1 WhaleSpeed（以下簡稱「本服務」）是由曲率引擎國際有限公司提供的 VPN 網路連接最佳化工具，透過系統提供的 VPN 加密隧道技術建立安全通道，改善使用者連線網路的品質與穩定性。</p>
<p>1.2 本服務僅提供網路通道與連線管理功能。我們不對您透過該通道存取的第三方內容負責，也不因提供本服務而成為任何第三方內容的服務提供者或發布者。</p>
<p>1.3 本服務可能因網路環境、裝置狀態、節點可用性，或適用法律法規、監管要求或服務政策限制而出現連線失敗、速度波動或中斷。我們不承諾不間斷、零延遲或完全適用於所有網路環境。</p>`,

      termsS2: `<h2>2. 帳號與登入</h2>
<p>2.1 本版本提供遊客登入與電子郵件註冊登入。您使用電子郵件註冊或登入時提交的電子郵件地址與密碼，會透過加密連線傳輸至我們的主控伺服器，用於身份驗證與帳號管理。伺服器端僅以安全雜湊（hash）形式保存密碼，不以明文保存；經您同意後，您的登入密碼亦可保存於本機 iOS 系統鑰匙圈，以支援重新登入。我們不會出售您的電子郵件地址、密碼或相關帳號資訊，亦不會將其提供給第三方用於獨立商業目的。為提供必要的伺服器託管與技術服務，相關基礎設施服務商可能在其職責範圍內接觸必要的技術資訊，但我們不會授權其將該等資訊用於獨立廣告、行銷、使用者輪廓分析或無關的商業目的。服務商仍可能依其服務條款及適用法律，為運作、保護與維護託管及網路服務而處理有限的基礎設施與維運中繼資料。</p>
<p>2.2 應用程式啟動時，如未選擇電子郵件登入，會自動以裝置安裝識別碼（installId）向服務端註冊或恢復訪客帳號，並簽發存取權杖；存取權杖、裝置 ID 與使用者 ID 儲存在裝置鑰匙圈中，用於識別該裝置與維持服務。該安裝識別碼本身不會直接揭示您的真實身份，但會與訪客帳號及相關服務紀錄產生關聯。卸載應用程式不會刪除鑰匙圈中的安裝識別碼；但若您曾提出並完成帳號註銷，服務端將移除安裝識別碼與已註銷使用者 ID 之間的關聯，日後以同一安裝識別碼啟動時，不會恢復已註銷的帳號；如需再次使用訪客功能，仍須重新進行應用程式提供的訪客登入流程。</p>
<p>2.3 您可以在設定中登出；登出後應用程式會重新使用訪客帳號。您可以透過應用程式內提供的帳號註銷功能，或透過下方聯絡方式提出帳號註銷請求。帳號註銷與登出不同，註銷後該帳號將無法繼續使用。</p>
<p>2.4 您應妥善保管裝置。因裝置遺失、越獄、被植入惡意軟體或主動洩漏憑證導致的損失，由您自行承擔。</p>
<p>2.5 您確認：使用本服務所使用的裝置與網路環境，均為您合法持有並有權使用的。若您代表組織使用本服務，您確認已取得該組織的授權。</p>`,

      termsS3: `<h2>3. 使用規則</h2>
<p>您承諾在使用本服務時遵守適用法規，不得：</p>
<ol>
<li>利用本服務從事任何違法、侵權、騷擾、詐欺、散播病毒或惡意軟體的行為；</li>
<li>未經授權存取、掃描、攻擊或干擾任何網路、伺服器或他人的裝置；</li>
<li>違反您所在地區的法律、監管要求或第三方服務條款；</li>
<li>繞過本服務的安全機制、偽造請求、逆向工程或試圖取得服務端憑證與簽章金鑰；</li>
<li>將本服務用於自動化爬取、濫用頻寬或影響其他使用者正常使用的行為。</li>
</ol>
<p>若您違反上述規則，我們有權限制或終止向您提供服務，並保留追究相應責任的權利。</p>`,

      termsS4: `<h2>4. 網路與裝置要求</h2>
<p>4.1 本服務需要 iOS 系統提供的網路擴充（VPN）權限。首次連線時會由系統彈出授權請求，您可選擇允許或拒絕；拒絕後相應功能無法使用。</p>
<p>4.2 本服務透過系統 VPN 通道運作。隧道由系統程序持有，應用程式退出或被終止後連線仍可能保持，您可在應用程式內或系統 VPN 設定中中斷。</p>
<p>4.3 連線狀態、伺服器選擇與用量統計依賴本地儲存與系統狀態；清除應用程式資料、卸載應用程式或更換裝置會導致統計紀錄遺失。</p>
<p>4.4 本應用程式不進行廣告、行為輪廓、跨服務追蹤或獨立商業目的之資料分析。相關資料類別與保留方式詳見《隱私政策》。</p>`,

      termsS5: `<h2>5. 智慧財產權</h2>
<p>5.1 本應用程式及服務端軟體、介面設計、圖示、文案、設定與相關技術資料的權利歸曲率引擎國際有限公司或相應權利人所有，受智慧財產權法律保護。</p>
<p>5.2 未經書面許可，您不得複製、修改、反編譯、反組譯、散發、出售或用於任何商業目的。</p>
<p>5.3 本應用程式使用的開源元件依其各自授權條款使用，相關聲明隨軟體提供。</p>`,

      termsS6: `<h2>6. 免責聲明</h2>
<p>6.1 本服務按「現況」提供。在法律允許的最大範圍內，我們不保證服務始終可用、安全、無誤或滿足您的特定需求。</p>
<p>6.2 因不可抗力（包括但不限於天然災害、網路故障、電信業者限制、政府行為、裝置硬體故障）導致的服務中斷或資料遺失，我們不承擔責任。</p>
<p>6.3 您透過本服務存取的第三方網站、應用程式或服務，其內容與行為由相應第三方負責。我們不對第三方內容的合法性、準確性或安全性負責。</p>
<p>6.4 您應自行評估並使用合法的網路服務。因您使用本服務的方式違反適用法律或第三方條款而產生的責任，由您自行承擔。</p>`,

      termsS7: `<h2>7. 服務變更與終止</h2>
<p>7.1 我們可能因營運、技術或法律原因調整、暫停或停止本服務的全部或部分功能，並會透過應用程式內提示或本頁面公告。</p>
<p>7.2 您可隨時停止使用本服務、中斷連線或在設定中登出；亦可透過應用程式內的帳號註銷流程提出註銷，或透過下方聯絡方式提出帳號註銷與安裝識別碼刪除請求。卸載應用程式不會自動刪除鑰匙圈中的安裝識別碼；若您從未註銷帳號，重裝後仍會識別為同一訪客帳號，但若您已完成帳號註銷，重裝後不會恢復已註銷的帳號；如需再次使用訪客功能，仍須重新進行應用程式提供的訪客登入流程。如需徹底清除鑰匙圈中的安裝識別碼，請透過下方聯絡方式聯繫我們。</p>
<p>7.3 服務終止後，第 5 條（智慧財產權）、第 6 條（免責聲明）、第 8 條（爭議解決）以及依其性質應繼續有效的條款繼續有效。</p>`,

      termsS8: `<h2>8. 爭議解決與其他</h2>
<p>8.1 本協議的訂立、履行、解釋及爭議解決適用中華人民共和國香港特別行政區法律（不論衝突法規則）。</p>
<p>8.2 因本協議引起的爭議，雙方應先友好協商；協商不成的，提交有管轄權的法院處理。</p>
<p>8.3 若本協議任何條款被認定為無效或不可執行，其餘條款仍繼續有效。</p>
<p>8.4 我們可因法律或業務需要更新本協議，更新後的版本將在本頁面公布並標註日期。繼續使用時即視為您接受更新後的協議。</p>`,

      termsS9: `<h2>9. 聯絡我們</h2>
<div class="contact-box">
曲率引擎國際有限公司<br>
Curvature Engine International Limited<br>
郵箱：<a href="mailto:qlyqguoji.service@gmail.com">qlyqguoji.service@gmail.com</a><br>
電話：<a href="tel:+85257630643">+852 57630643</a><br>
註冊地址：香港
</div>
<p style="margin-top:10px">如您對本協議有任何疑問，請透過以上方式聯繫我們。</p>`
    },

    en: {
      langSwitchLabel: `Language`,
      pageTitleIndex: `WhaleSpeed - Legal Terms`,
      pageTitlePrivacy: `Privacy Policy - WhaleSpeed`,
      pageTitleTerms: `Terms of Service - WhaleSpeed`,
      subtitleIndex: `Curvature Engine International Limited · Legal Terms`,
      subtitlePrivacy: `WhaleSpeed · Privacy Policy`,
      subtitleTerms: `WhaleSpeed · Terms of Service`,
      navOverview: `Overview`,
      navPrivacy: `Privacy Policy`,
      navTerms: `Terms of Service`,
      metaApp: `App`,
      metaOperator: `Operator`,
      metaEffective: `Effective Date`,
      metaUpdated: `Last Updated`,
      dateValue: `December 28, 2026`,
      privacyEffectiveDate: `December 18, 2026`,
      privacyDate: `December 28, 2026`,
      companyName: `Curvature Engine International Limited`,
      footerRights: `All rights reserved.`,
      footerContactLabel: `Contact email:`,
      footerPhoneLabel: `Phone:`,
      footerViewPrivacy: `View Privacy Policy`,
      footerViewTerms: `View Terms of Service`,
      footerBackOverview: `Back to Overview`,
      toc: `Contents`,
      backTopAria: `Back to top`,
      entryPrivacyTitle: `Privacy Policy`,
      entryPrivacyDesc: `How we collect, use, store and protect your information`,
      entryTermsTitle: `Terms of Service`,
      entryTermsDesc: `Terms and conditions to read and agree before using this service`,
      privacyNote: `This policy explains how WhaleSpeed (the "App") handles your information. This version includes account sign-in, account deletion, VPN connectivity, node selection, device list, usage statistics, feedback and version checks. We do not record users' browsing activities or communication contents, but with your consent we process limited connection-quality telemetry, which may be associated with your account through the authenticated session used for upload requests, and separate technical diagnostic records that may include IP-subnet-level (/24) information and may remain linkable to technical request records. This version does not include a membership page, subscriptions, or in-app purchases.`,
      termsNote: `Welcome to WhaleSpeed. Please read and understand this Agreement before using the App. By downloading, installing or using the App, you confirm that you have read and agree to comply with this Agreement and the Privacy Policy. If you do not agree, please stop using the App.`,

      privacyTocList: `<li><a href="#s1">Information We Collect</a></li>
<li><a href="#s2">VPN Connection and Network Data</a></li>
<li><a href="#s3">How We Use Information</a></li>
<li><a href="#s4">Permissions and Device Capabilities</a></li>
<li><a href="#s5">Storage and Security of Information</a></li>
<li><a href="#s6">Technical Logs and Data Retention</a></li>
<li><a href="#s7">Infrastructure and Cloud Hosting</a></li>
<li><a href="#s8">Third-Party Data Sharing</a></li>
<li><a href="#s9">Sign-In, Sign-Out and Account Deletion</a></li>
<li><a href="#s10">Privacy Popups and Consent Status</a></li>
<li><a href="#s11">Device List, Feedback and Version Checks</a></li>
<li><a href="#s12">Your Rights</a></li>
<li><a href="#s13">Children's Privacy</a></li>
<li><a href="#s14">Policy Updates and Contact Us</a></li>`,

      privacyS1: `<h2>1. Information We Collect</h2>
<h3>1.1 Device Identifier</h3>
<p><strong>Installation Identifier and Guest Accounts</strong></p>
<p>On first launch, the App generates a unique installation identifier (installId) and stores it in the system Keychain to identify an App installation and support guest account registration, account continuity, and device management.</p>
<p>The installation identifier does not directly reveal your real-world identity. However, while your guest account is active, it may be associated with your guest account and related service records.</p>
<p>When you request account deletion, we invalidate the associated User ID and remove the association between that User ID and the installation identifier. The installation identifier itself may be retained for device-level identification and service continuity, but it will no longer be associated with the deleted User ID or used to restore that deleted account.</p>
<p>If you register again using the same email address after account deletion, a new User ID will be created. The new account will be treated as a separate account and will not automatically restore the deleted account or its associated records.</p>
<h3>1.2 Account and Sign-In Information</h3>
<p>This version offers guest sign-in and email registration and sign-in. The email address and password you submit are transmitted over an encrypted connection to our main control server for authentication and account management. The server stores your password only as a secure hash, never in plain text; with your consent, your login password may also be stored in the iOS Keychain on your device to support re-sign-in. We do not sell your email address, password or related account information, nor provide it to third parties for independent commercial purposes. To provide necessary server hosting and technical services, relevant infrastructure providers may access necessary technical information within the scope of their duties, but we do not authorize them to use such information for independent advertising, marketing, profiling or unrelated commercial purposes. The provider may still process limited infrastructure and operational metadata as necessary to operate, secure and maintain its hosting and network services, subject to its service terms and applicable laws. The sign-in status and email address are also stored in local preferences; the access token, refresh token, user ID and device ID are stored in the iOS Keychain. We never print passwords, tokens or credentials in logs.</p>
<h3>1.3 Network Connections, Usage Statistics and Telemetry</h3>
<p>To provide server selection, usage statistics and service-quality monitoring, the App records locally: connection time, disconnection time, usage duration, selected server node, protocol type, connection status and traffic statistics. With your consent, limited connection-quality statistics are uploaded to our servers. These statistics may be associated with your account through the authenticated session used for the upload request. The upload includes the statistics window, node identifier, protocol, connection success or failure, handshake latency, round-trip latency, disconnects, error codes, and bytes uploaded and downloaded.</p>
<p>These technical statistics are used solely for connection performance monitoring, service diagnostics, and operational maintenance. They do not include browsing history, visited website addresses, DNS query contents, or decrypted communication content.</p>
<p><strong>Telemetry and Account Association</strong></p>
<p>With your consent, WhaleSpeed periodically uploads limited VPN connection events and connection-quality metrics to our servers.</p>
<p>The telemetry may include connection initiation events, connection and disconnection status, connection duration, VPN node identifiers, connection latency, round-trip latency, disconnection counts, technical error codes, and aggregated traffic statistics.</p>
<p>The telemetry request does not include User IDs, email addresses, Device UUIDs, installation identifiers, or IP addresses in its telemetry payload. However, the upload request uses an authenticated session credential to authorize the request. As a result, the telemetry may be associated with the relevant user account on our servers.</p>
<p>We use this information for VPN service operation, connection-quality monitoring, technical troubleshooting, service reliability, and infrastructure performance management. We do not use it for cross-app advertising or tracking.</p>
<h3>1.4 Configuration Information Delivered by the Server</h3>
<p>The App retrieves client configurations from the server (including server addresses, ports and protocol types) and uses them only after verifying the signature and integrity locally. The configurations are not published on this page and do not contain your personal identification information.</p>
<h3>1.5 Consent Status and Local Preferences</h3>
<p>We store your consent status for the Privacy Policy and the pre-connection notice locally, along with preferences such as language. These statuses are used only to control feature flows and do not contain browsing history or communication contents.</p>
<h3>1.6 Data Categories During VPN Use</h3>
<table>
<thead><tr><th>Data Type</th><th>Handling</th><th>Retention</th></tr></thead>
<tbody>
<tr><td>User browsing history</td><td>Not recorded</td><td>Not applicable</td></tr>
<tr><td>Websites visited</td><td>Not recorded</td><td>Not applicable</td></tr>
<tr><td>DNS query contents</td><td>Not recorded</td><td>Not applicable</td></tr>
<tr><td>Decrypted communication contents</td><td>Not collected or stored</td><td>Not applicable</td></tr>
<tr><td>Sign-in credentials and account identifiers</td><td>Keychain / local preferences</td><td>Cleared on sign-out, deletion or credential expiration</td></tr>
<tr><td>VPN connection status</td><td>Recorded locally</td><td>As described in this Policy</td></tr>
<tr><td>Connection time and duration</td><td>Recorded locally</td><td>As described in this Policy</td></tr>
<tr><td>Node, protocol and latency</td><td>Recorded locally; limited telemetry uploaded with consent</td><td>As described in this Policy</td></tr>
<tr><td>Upload and download traffic</td><td>Recorded locally; limited statistics uploaded with consent</td><td>As described in this Policy</td></tr>
<tr><td>Technical diagnostic data (IP /24 subnet and path deduplicated)</td><td>Processed for technical deduplication; may remain linkable to technical request records</td><td>Up to 30 days</td></tr>
<tr><td>Detailed telemetry</td><td>Technical operational statistics</td><td>Up to 7 days</td></tr>
<tr><td>Aggregated telemetry</td><td>Aggregated statistics</td><td>Up to 90 days</td></tr>
<tr><td>Local runtime logs (in memory, up to 3,000 entries)</td><td>Stored only on device, not automatically uploaded</td><td>Current session</td></tr>
<tr><td>Local error log files (debugging mode)</td><td>Stored only on device, not automatically uploaded</td><td>Up to 7 days</td></tr>
<tr><td>Cloud provider infrastructure and operational logs</td><td>Managed by the provider under its terms and applicable law</td><td>Per provider policy</td></tr>
</tbody>
</table>
<p>IP /24 subnet deduplication is not equivalent to full anonymization. We therefore describe these records as IP-subnet-level deduplicated technical diagnostic data rather than fully anonymous data.</p>`,

      privacyS2: `<h2>2. VPN Connection and Network Data</h2>
<p>Our application provides VPN connectivity through an encrypted network tunnel.</p>
<p>When a VPN connection is active, network packets and the technical routing information necessary to establish, maintain, and operate the VPN connection are processed.</p>
<p>We do not intentionally collect, record, or retain users' browsing history, the websites they visit, their DNS query records, or the contents of their communications.</p>
<p>We do not inspect or retain decrypted user communications or create records of users' browsing activities.</p>
<p>Our VPN servers process network traffic solely to provide the VPN connectivity service requested by users. We do not use VPN traffic contents or browsing activities for advertising, behavioral profiling, or unrelated marketing purposes.</p>
<p>With your consent, the following limited technical information may be processed or uploaded for service operation and maintenance:</p>
<ul>
<li>Technical request information required to communicate with our backend.</li>
<li>Error and abnormal request information used for troubleshooting.</li>
<li>Node identifier, protocol, connection result, handshake latency, round-trip latency, disconnects and error codes.</li>
<li>Aggregated traffic statistics such as bytes uploaded and downloaded.</li>
</ul>
<p>Separately from the connection-quality telemetry described in Section 1.3, our servers may process limited technical diagnostic information, including IP address subnet information (/24) and request paths, for request deduplication, security, troubleshooting, and service maintenance. This diagnostic information is separate from the telemetry payload described in Section 1.3. The telemetry payload itself does not contain IP addresses.</p>
<p>These technical records do not intentionally contain users' browsing history, visited website addresses, or communication contents.</p>`,

      privacyS3: `<h2>3. How We Use Information</h2>
<p>We use the above information only for the following purposes:</p>
<ul>
<li>Providing guest sign-in, email sign-in, token refresh, sign-out and account deletion;</li>
<li>Providing, establishing, maintaining and optimizing VPN connectivity and network connectivity;</li>
<li>Delivering available network node configurations to you, and establishing, maintaining and switching VPN connections;</li>
<li>Measuring network latency of each node to support server selection and interface display;</li>
<li>Calculating connection duration, traffic and usage events locally and generating the usage statistics screen;</li>
<li>Displaying the device list, handling feedback and checking the App version;</li>
<li>Troubleshooting, safeguarding service security, and performing capacity planning based on aggregated telemetry;</li>
<li>Storing your consent status for the Privacy Policy and pre-connection notice to control feature flows.</li>
</ul>
<p>We do not use the above information for any other purpose without your consent.</p>`,

      privacyS4: `<h2>4. Permissions and Device Capabilities</h2>
<p>To provide network connectivity optimization, the App requests the following system permissions or capabilities:</p>
<ul>
<li><strong>Network Extension (Packet Tunnel Provider)</strong>: creates the VPN tunnel and forwards network traffic according to the configuration. The tunnel is held by the system NetworkExtension process, so quitting the App does not disconnect it automatically.</li>
<li><strong>App Group Shared Storage</strong>: shares configurations and state between the App and the network extension at <code>group.com.xinyao.whalespeed</code>.</li>
<li><strong>Notification Permission</strong>: requested when we need to notify you about connection status or anomalies. You can disable it in system settings.</li>
<li><strong>Local Network Access</strong>: used to detect network status and node connectivity.</li>
</ul>
<p>You may revoke these permissions at any time in iOS Settings, but the corresponding features may then become unavailable.</p>`,

      privacyS5: `<h2>5. Storage and Security of Information</h2>
<ul>
<li>Device identifiers, access tokens, refresh tokens and user IDs are stored in the iOS Keychain and protected by system-provided access controls; with your consent, your sign-in password may also be stored locally in the Keychain; on the server side, passwords are stored only as a secure hash, never in plain text.</li>
<li>Email addresses, sign-in status, privacy consent status and language preferences are stored in local preferences on the device.</li>
<li>Configuration caches, connection session records, usage events and pending telemetry are stored in local files and an SQLite database inside the App Group container.</li>
<li>VPN traffic is transmitted through an encrypted tunnel. We do not store decrypted user communications on our VPN servers.</li>
<li>Business requests are transmitted over HTTPS using system certificate validation; client configurations are additionally verified by signature and integrity checks. We never accept unverified server configurations.</li>
<li>We do not enable traffic mirroring, export of VPN access logs, or third-party log management services through the hosting provider.</li>
<li>Logs retain requestId for troubleshooting but never print passwords, tokens, device IDs, UUIDs or other credentials.</li>
</ul>
<p>Despite these measures, internet transmission and device storage cannot be guaranteed absolutely secure. Please keep your device safe and avoid jailbreaking it or installing malicious software.</p>`,

      privacyS6: `<h2>6. Technical Logs and Data Retention</h2>
<p>We minimize the collection and retention of technical information.</p>
<ol>
<li><strong>Technical diagnostic records:</strong> Abnormal requests and service error records are deduplicated using IP address subnet information (/24) and request paths. These records are retained for up to 30 days and used exclusively for troubleshooting and service maintenance.</li>
<li><strong>Detailed telemetry statistics:</strong> Retained for up to 7 days and used to monitor service performance and diagnose operational issues.</li>
<li><strong>Aggregated telemetry statistics:</strong> Retained for up to 90 days and used for service performance analysis and infrastructure capacity planning.</li>
<li><strong>Local runtime logs:</strong> Held in device memory, up to 3,000 entries, available only for you to view, copy or clear on the device. They are not automatically uploaded.</li>
<li><strong>Local error log files:</strong> If temporarily written to a local file during debugging for troubleshooting, retained for up to 7 days and then cleared; they are not persistently stored during normal use.</li>
<li><strong>Pending telemetry:</strong> Deleted after successful upload or an invalid response (such as a parameter error or unauthorized request). Temporary network or server failures retain the pending entry in the local database for retry under the next available network condition. There is currently no fixed maximum retention period for pending telemetry; an entry may remain stored until one of those deletion conditions occurs or the relevant local App data is otherwise cleared.</li>
<li><strong>Local connection and usage records:</strong> Stored in the local database for usage statistics. Uninstalling the App generally removes these records with the App data, but identifiers and credentials in the Keychain may persist.</li>
</ol>
<p>We do not intentionally retain VPN browsing activities, visited website addresses, or the contents of user communications.</p>
<p>Retention periods stated above apply to the categories for which a specific period is listed. Pending telemetry follows the separate retry and deletion process described above and currently has no fixed maximum retention period. Applicable legal requirements may require different handling.</p>`,

      privacyS7: `<h2>7. Infrastructure and Cloud Hosting</h2>
<p>WhaleSpeed uses cloud infrastructure to operate its control-plane services and VPN server nodes.</p>
<p><strong>Control-plane infrastructure:</strong></p>
<p>RainYun (Guangzhou Runyu Technology Co., Ltd.) KVM cloud servers located in Los Angeles, California, United States.</p>
<p><strong>VPN server infrastructure:</strong></p>
<p>RainYun (Guangzhou Runyu Technology Co., Ltd.) KVM cloud servers located in Germany.</p>
<p>RainYun provides virtual machine hosting and network connectivity infrastructure for both our control-plane services and VPN server nodes.</p>
<p>RainYun acts solely as our infrastructure hosting and network connectivity provider. It does not participate in WhaleSpeed's VPN service operations, user authentication, or application-level business logic, and it does not manage users' application accounts or credentials.</p>
<p>As an underlying infrastructure provider, RainYun may have technical administrative capabilities over the virtual machine environment and underlying network infrastructure. Certain network transmission metadata, such as source and destination IP addresses, connection timestamps, and traffic volume, may be technically observable at the infrastructure level during normal network operations.</p>
<p>VPN traffic is transmitted through an encrypted tunnel between the user's device and the VPN server. We do not authorize RainYun to inspect, collect, or use decrypted user communications. We have not configured traffic mirroring or third-party VPN traffic log exports.</p>
<p>Infrastructure and platform operational logs maintained by the hosting provider are governed by its own service terms and applicable laws.</p>
<p>We configure our own systems to minimize data collection and retention. We do not intentionally retain users' browsing history, visited website addresses, DNS query history, or communication contents on our VPN servers.</p>`,

      privacyS8: `<h2>8. Third-Party Data Sharing</h2>
<p>We do not sell user data, and we do not provide user data to third parties for independent advertising, marketing, profiling, or other independent commercial purposes. Cloud providers process necessary technical information in accordance with their infrastructure hosting duties. We do not authorize our infrastructure provider to use user information for independent advertising, marketing, profiling, or unrelated commercial purposes.</p>
<p>RainYun (Guangzhou Runyu Technology Co., Ltd.) is our cloud infrastructure provider for both the control-plane services hosted in Los Angeles, United States, and the VPN server nodes hosted in Germany.</p>
<p>As necessary to operate, secure, and maintain its hosting and network services, RainYun may independently process limited infrastructure and operational metadata under its own service terms and applicable laws.</p>
<p>Due to its underlying infrastructure management capabilities, RainYun may technically observe limited network transmission metadata, including source and destination IP addresses, connection timestamps, and traffic volume, as part of normal infrastructure operations.</p>
<p>We do not provide RainYun with users' browsing history, visited website addresses, DNS query history, decrypted communication contents, or VPN activity logs for independent use.</p>
<p>We do not configure traffic mirroring or authorize third-party VPN traffic log exports. Any infrastructure operational logs independently maintained by the hosting provider are subject to its service terms and applicable laws.</p>
<p>This version contains no third-party advertising SDK and does not enable IDFA, advertising tracking or cross-app tracking. We do not sell your personal information, and we do not provide your information to third parties for independent advertising, marketing, or other independent commercial purposes.</p>`,

      privacyS9: `<h2>9. Sign-In, Sign-Out and Account Deletion</h2>
<p>This version offers guest sign-in and email sign-in. Sign-in requests carry the installation identifier, platform type and App version; email sign-in additionally carries the email address and password you enter. On successful sign-in, the server returns an access token, refresh token, device ID and user ID.</p>
<p>You can sign out in Settings. Sign-out invalidates the current server token, clears the local email address and password, and establishes a new guest sign-in state. Sign-out is not account deletion.</p>
<p>You may request account deletion through the in-App account deletion flow or using the contact details below. After verifying your identity, we delete or anonymize personal information and account records associated with the account, except where retention is required by law. Once account deletion is completed, the association between the original email address and the deleted User ID is removed from our servers, and the deleted account can no longer be used to sign in.</p>
<p><strong>Account Deletion and Identifier Retention</strong></p>
<p>When an account deletion request is completed:</p>
<ul>
<li>The associated User ID is invalidated and marked as deleted.</li>
<li>The association between the installation identifier and the deleted User ID is removed.</li>
<li>The association between the email address and the deleted User ID is deleted from our servers.</li>
<li>The installation identifier may be retained separately for device-level identification and service continuity.</li>
<li>Account information and personal data associated with the deleted account are deleted or handled in accordance with the retention requirements described in this Policy.</li>
<li>Registering again with the same email address creates a new User ID and does not restore the previously deleted account.</li>
</ul>
<p>Retaining the installation identifier does not mean that the deleted User ID or the deleted account is reactivated.</p>`,

      privacyS10: `<h2>10. Privacy Popups and Consent Status</h2>
<p>This version displays a Privacy Policy popup on first launch and asks you to read it and choose whether to agree. If you do not agree, we will not start guest sign-in, version checks or telemetry uploads that require consent.</p>
<p>Before the first VPN connection, the App displays a pre-connection privacy notice. If you do not agree, we will not establish the VPN connection.</p>
<p>Your consent status is stored only in local preferences on the device and is not uploaded to our servers. You may withdraw your consent to optional telemetry uploads at any time by contacting us through the email address below. After withdrawal, the App will stop collecting and uploading telemetry that relies on your consent. Previously uploaded records will be handled according to the retention periods and deletion procedures described in this Policy. Any telemetry already queued locally but not yet successfully uploaded before withdrawal will no longer be sent.</p>`,

      privacyS11: `<h2>11. Device List, Feedback and Version Checks</h2>
<p><strong>Device list:</strong> To help you view devices associated with your account, we request the device ID, platform, device model, App version, status, last-seen time and whether the device is the current device. These device records are associated with your account and are used to display and manage devices connected to your account. They are not used for advertising or cross-app tracking. This version does not support deleting an individual device.</p>
<p><strong>Feedback:</strong> Input on the feedback screen is validated and displayed locally only and is not automatically uploaded. If you want us to receive your feedback, please use the contact details below.</p>
<p><strong>Version checks:</strong> We process the App version, build number and platform to determine whether an update is needed and may redirect you to the App Store. This process does not collect communication contents or browsing activities.</p>
<p><strong>Local logs:</strong> Local logs are held in memory, up to 3,000 entries, and are available only for you to view, copy or clear on the device. They are not automatically uploaded.</p>`,

      privacyS12: `<h2>12. Your Rights</h2>
<p>You may:</p>
<ul>
<li>Sign out of the current account or request account deletion as described in Section 9;</li>
<li>Revoke permissions such as notifications and local network access in system settings;</li>
<li>Request access, correction or deletion of information we hold about you, or withdraw consent;</li>
<li>Request deletion of technical diagnostic or telemetry records where we can reasonably associate them with your device or account;</li>
<li>Request removal of the device identifier stored in the iOS Keychain;</li>
<li>Submit a data deletion request or privacy inquiry through the contact channel below.</li>
</ul>
<p>We will process your request within a reasonable period after verifying your identity.</p>`,

      privacyS13: `<h2>13. Children's Privacy</h2>
<p>The App is not directed at children under 14 and we do not knowingly collect personal information from children. If we discover that we have inadvertently collected such information, we will delete it as soon as possible. If a guardian finds that a child has provided personal information, please contact us using the details below.</p>`,

      privacyS14: `<h2>14. Policy Updates and Contact Us</h2>
<p>We may update this policy due to feature changes or legal requirements. The updated version will be published in the App or on this page with the update date. We will provide additional notice of material changes where appropriate.</p>
<p>If you have any questions, comments, complaints, or data deletion requests about this policy, please contact:</p>
<div class="contact-box">
Curvature Engine International Limited<br>
Email: <a href="mailto:qlyqguoji.service@gmail.com">qlyqguoji.service@gmail.com</a><br>
Phone: <a href="tel:+85257630643">+852 57630643</a><br>
Registered address: Hong Kong
</div>
<p style="margin-top:10px">We will respond as soon as possible after receiving your email.</p>`,

      termsTocList: `<li><a href="#s1">Description of Service</a></li>
<li><a href="#s2">Accounts and Sign-In</a></li>
<li><a href="#s3">Rules of Use</a></li>
<li><a href="#s4">Network and Device Requirements</a></li>
<li><a href="#s5">Intellectual Property</a></li>
<li><a href="#s6">Disclaimer</a></li>
<li><a href="#s7">Changes and Termination</a></li>
<li><a href="#s8">Dispute Resolution and Other</a></li>
<li><a href="#s9">Contact Us</a></li>`,

      termsS1: `<h2>1. Description of Service</h2>
<p>1.1 WhaleSpeed (the "Service") is a VPN-based network connectivity optimization tool provided by Curvature Engine International Limited that establishes a secure channel through the system-provided VPN encrypted tunnel technology to improve the quality and stability of network access.</p>
<p>1.2 The Service provides only network channels and connection management. We are not responsible for third-party content you access through the channel, and providing the Service does not make us a provider or publisher of any third-party content.</p>
<p>1.3 The Service may experience connection failures, speed fluctuations or interruptions due to network conditions, device status, node availability, or applicable laws and regulations, regulatory requirements, or service policy restrictions. We do not promise uninterrupted, zero-latency service or suitability for every network environment.</p>`,

      termsS2: `<h2>2. Accounts and Sign-In</h2>
<p>2.1 This version offers guest sign-in and email registration and sign-in. The email address and password you submit when registering or signing in with email are transmitted over an encrypted connection to our main control server for authentication and account management. The server stores your password only as a secure hash, never in plain text; with your consent, your login password may also be stored in the iOS Keychain on your device to support re-sign-in. We do not sell your email address, password or related account information, nor provide it to third parties for independent commercial purposes. To provide necessary server hosting and technical services, relevant infrastructure providers may access necessary technical information within the scope of their duties, but we do not authorize them to use such information for independent advertising, marketing, profiling or unrelated commercial purposes. The provider may still process limited infrastructure and operational metadata as necessary to operate, secure and maintain its hosting and network services, subject to its service terms and applicable laws.</p>
<p>2.2 On startup, if you do not choose email sign-in, the App automatically registers or restores a guest account with the server using your device installation identifier (installId) and issues an access token; the access token, device ID and user ID are stored in the device Keychain to identify the device and maintain the service. The installation identifier does not directly reveal your real-world identity, but it may be associated with your guest account and related service records. Uninstalling the App does not delete the installation identifier in the Keychain; however, if you have previously completed account deletion, the server will have removed the association between the installation identifier and the deleted User ID, and subsequent launches with the same installation identifier will not restore the deleted account; any subsequent guest access must go through the App's guest sign-in process.</p>
<p>2.3 You can sign out in Settings; after sign-out, the App returns to guest sign-in. You can request account deletion through the account deletion feature provided in the App or via the contact details below. Account deletion is different from signing out; once deleted, the account can no longer be used.</p>
<p>2.4 You are responsible for keeping your device secure. Any loss caused by device loss, jailbreaking, malware installation or voluntary disclosure of credentials is your responsibility.</p>
<p>2.5 You confirm that the device and network environment used to access the Service are lawfully held and authorized for your use. If you use the Service on behalf of an organization, you confirm that you have obtained that organization's authorization.</p>`,

      termsS3: `<h2>3. Rules of Use</h2>
<p>You undertake to comply with applicable laws and regulations when using the Service and not to:</p>
<ol>
<li>use the Service for any unlawful, infringing, harassing, fraudulent or virus- or malware-distributing activity;</li>
<li>access, scan, attack or interfere with any network, server or another person's device without authorization;</li>
<li>violate the laws, regulatory requirements or third-party service terms of your region;</li>
<li>circumvent the Service's security mechanisms, forge requests, reverse engineer or attempt to obtain server credentials or signing keys;</li>
<li>use the Service for automated scraping, bandwidth abuse or behavior that affects other users' normal use.</li>
</ol>
<p>If you violate these rules, we may restrict or terminate the Service for you and reserve the right to pursue appropriate liability.</p>`,

      termsS4: `<h2>4. Network and Device Requirements</h2>
<p>4.1 The Service requires the Network Extension (VPN) permission provided by iOS. On the first connection, the system will display an authorization request that you may allow or deny; denying it will make the corresponding feature unavailable.</p>
<p>4.2 The Service operates through the system VPN channel. The tunnel is held by a system process, so the connection may remain after the App is quit or terminated. You can disconnect in the App or in system VPN settings.</p>
<p>4.3 Connection status, server selection and usage statistics depend on local storage and system state. Clearing App data, uninstalling the App or changing devices will result in loss of statistical records.</p>
<p>4.4 The App does not use data for advertising, behavioral profiling, cross-service tracking or independent commercial purposes. The categories of data processed and retention practices are described in the Privacy Policy.</p>`,

      termsS5: `<h2>5. Intellectual Property</h2>
<p>5.1 All rights to the App and server software, interface design, icons, copy, configurations and related technical materials belong to Curvature Engine International Limited or the respective rights holders and are protected by intellectual property laws.</p>
<p>5.2 Without written permission, you may not copy, modify, decompile, disassemble, distribute, sell or use them for any commercial purpose.</p>
<p>5.3 Open-source components used by the App are governed by their respective licenses, with relevant notices provided together with the software.</p>`,

      termsS6: `<h2>6. Disclaimer</h2>
<p>6.1 The Service is provided "as is". To the maximum extent permitted by law, we do not warrant that the Service will always be available, secure, error-free or meet your particular requirements.</p>
<p>6.2 We are not liable for service interruptions or data loss caused by force majeure, including but not limited to natural disasters, network failures, carrier restrictions, government actions or device hardware failures.</p>
<p>6.3 Third-party websites, apps or services you access through the Service are the responsibility of those third parties. We are not responsible for the legality, accuracy or security of third-party content.</p>
<p>6.4 You should assess for yourself and use lawful network services. You bear any liability arising from your use of the Service in violation of applicable laws or third-party terms.</p>`,

      termsS7: `<h2>7. Changes and Termination</h2>
<p>7.1 We may adjust, suspend or stop all or part of the Service for operational, technical or legal reasons, and will announce this through in-App notices or on this page.</p>
<p>7.2 You may stop using the Service, disconnect or sign out in Settings at any time. You may also request account deletion through the in-App account deletion flow, or request account deletion and removal of the installation identifier via the contact details below. Uninstalling the App does not automatically delete the installation identifier in the Keychain; if you have not previously deleted your account, reinstalling the App will still identify the same guest account, but if you have completed account deletion, reinstalling will not restore the deleted account; any subsequent guest access must go through the App's guest sign-in process. Contact us using the details below if you want the installation identifier in the Keychain fully removed.</p>
<p>7.3 After termination, Section 5 (Intellectual Property), Section 6 (Disclaimer), Section 8 (Dispute Resolution) and any other provisions that by their nature should survive will remain in effect.</p>`,

      termsS8: `<h2>8. Dispute Resolution and Other</h2>
<p>8.1 The formation, performance, interpretation and dispute resolution of this Agreement are governed by the laws of the Hong Kong Special Administrative Region of the People's Republic of China, without regard to conflict-of-law rules.</p>
<p>8.2 Disputes arising from this Agreement shall first be resolved through friendly negotiation; failing that, they shall be submitted to a court of competent jurisdiction.</p>
<p>8.3 If any provision of this Agreement is held invalid or unenforceable, the remaining provisions shall continue in effect.</p>
<p>8.4 We may update this Agreement for legal or business needs. The updated version will be published on this page with the date. Continued use constitutes acceptance of the updated Agreement.</p>`,

      termsS9: `<h2>9. Contact Us</h2>
<div class="contact-box">
Curvature Engine International Limited<br>
Email: <a href="mailto:qlyqguoji.service@gmail.com">qlyqguoji.service@gmail.com</a><br>
Phone: <a href="tel:+85257630643">+852 57630643</a><br>
Registered address: Hong Kong
</div>
<p style="margin-top:10px">If you have any questions about this Agreement, please contact us using the details above.</p>`
    },
    ko: {
      langSwitchLabel: `언어 선택`,
      pageTitleIndex: `WhaleSpeed - 법적 약관`,
      pageTitlePrivacy: `개인정보 처리방침 - WhaleSpeed`,
      pageTitleTerms: `이용약관 - WhaleSpeed`,
      subtitleIndex: `Curvature Engine International Limited · 법적 약관`,
      subtitlePrivacy: `WhaleSpeed · 개인정보 처리방침`,
      subtitleTerms: `WhaleSpeed · 이용약관`,
      navOverview: `개요`,
      navPrivacy: `개인정보 처리방침`,
      navTerms: `이용약관`,
      metaApp: `애플리케이션`,
      metaOperator: `운영 주체`,
      metaEffective: `시행일`,
      metaUpdated: `최종 업데이트`,
      dateValue: `2026년 12월 28일`,
      privacyEffectiveDate: `2026년 12월 18일`,
      privacyDate: `2026년 12월 28일`,
      companyName: `Curvature Engine International Limited`,
      footerRights: `모든 권리 보유.`,
      footerContactLabel: `연락처 이메일:`,
      footerPhoneLabel: `연락처 전화:`,
      footerViewPrivacy: `개인정보 처리방침 보기`,
      footerViewTerms: `이용약관 보기`,
      footerBackOverview: `개요로 돌아가기`,
      toc: `목차`,
      backTopAria: `맨 위로`,
      entryPrivacyTitle: `개인정보 처리방침`,
      entryPrivacyDesc: `당사가 귀하의 정보를 수집, 사용, 저장 및 보호하는 방식`,
      entryTermsTitle: `이용약관`,
      entryTermsDesc: `본 서비스 이용 전에 읽고 동의해야 하는 약관 및 조건`,
      privacyNote: `본 정책은 WhaleSpeed(이하 "본 애플리케이션")이 귀하의 정보를 처리하는 방식을 설명합니다. 본 애플리케이션은 계정 로그인, 계정 탈퇴, VPN 네트워크 연결, 노드 선택, 기기 목록, 사용 통계, 의견 피드백 및 버전 확인 등의 기능을 제공합니다. 당사는 사용자의 브라우징 활동이나 통신 내용을 기록하지 않으나, 귀하의 동의를 받은 경우 업로드 요청에 사용되는 인증된 세션을 통해 귀하의 계정과 연결될 수 있는 제한적인 연결 품질 원격 측정, 그리고 IP 서브넷 수준(/24) 정보를 포함할 수 있으며 기술 요청 기록과 연결될 수 있는 별도의 기술 진단 기록을 처리합니다. 본 버전에는 멤버십 페이지, 구독 또는 인앱 구매 기능이 없습니다.`,
      termsNote: `WhaleSpeed를 사용해 주셔서 감사합니다. 사용하기 전에 본 약관을 자세히 읽고 이해해 주시기 바랍니다. 애플리케이션을 다운로드, 설치 또는 사용함으로써 귀하는 본 약관 및 《개인정보 처리방침》을 읽고 준수하는 데 동의한 것으로 간주됩니다. 동의하지 않으시는 경우 사용을 중단해 주시기 바랍니다.`,

      privacyTocList: `<li><a href="#s1">수집하는 정보</a></li>
        <li><a href="#s2">VPN 연결 및 네트워크 데이터</a></li>
        <li><a href="#s3">정보 이용 방법</a></li>
        <li><a href="#s4">권한 및 기기 기능</a></li>
        <li><a href="#s5">정보 저장 및 보안</a></li>
        <li><a href="#s6">기술 로그 및 데이터 보관</a></li>
        <li><a href="#s7">인프라 및 클라우드 호스팅</a></li>
        <li><a href="#s8">제3자 데이터 공유</a></li>
        <li><a href="#s9">계정 로그인, 로그아웃 및 탈퇴</a></li>
        <li><a href="#s10">개인정보 팝업 및 동의 상태</a></li>
        <li><a href="#s11">기기 목록, 의견 피드백 및 버전 확인</a></li>
        <li><a href="#s12">귀하의 권리</a></li>
        <li><a href="#s13">아동의 개인정보</a></li>
        <li><a href="#s14">정책 업데이트 및 문의</a></li>`,

      privacyS1: `<h2>1. 수집하는 정보</h2>
        <h3>1.1 기기 식별자</h3>
        <p><strong>설치 식별자와 게스트 계정</strong></p>
        <p>최초 실행 시 본 애플리케이션은 고유한 설치 식별자(installId)를 생성하여 시스템 키체인에 저장하며, 이는 앱 설치 인스턴스를 식별하고 게스트 계정 등록, 계정 연속성 유지 및 기기 관리를 지원하는 데 사용됩니다.</p>
        <p>설치 식별자 자체는 귀하의 실제 신원을 직접적으로 드러내지 않습니다. 다만 게스트 계정이 활성 상태인 동안에는 귀하의 게스트 계정 및 관련 서비스 기록과 연결될 수 있습니다.</p>
        <p>계정 삭제를 요청하시면 당사는 연결된 사용자 ID(User ID)를 무효화하고 해당 사용자 ID와 설치 식별자 간의 연결을 해제합니다. 설치 식별자 자체는 기기 수준 식별과 서비스 연속성을 위해 보존될 수 있으나, 삭제된 사용자 ID와 더 이상 연결되지 않으며 해당 삭제된 계정을 복원하는 데 사용되지 않습니다.</p>
        <p>계정 삭제 후 동일한 이메일 주소로 다시 가입하시면 새로운 사용자 ID가 생성됩니다. 새 계정은 별도의 계정으로 처리되며 삭제된 계정이나 그 관련 기록을 자동으로 복원하지 않습니다.</p>
        <h3>1.2 계정 및 로그인 정보</h3>
        <p>본 버전은 게스트 로그인과 이메일 등록 및 로그인을 제공합니다. 제출하신 이메일 주소와 비밀번호는 암호화된 연결을 통해 주 제어 서버로 전송되어 인증 및 계정 관리에 사용됩니다. 서버에서는 비밀번호를 안전한 해시(hash) 형태로만 저장하며 평문으로 저장하지 않습니다. 귀하의 동의가 있는 경우에만 로그인 비밀번호가 기기의 iOS 시스템 키체인에도 저장되어 재로그인을 지원할 수 있습니다. 당사는 귀하의 이메일 주소, 비밀번호 또는 관련 계정 정보를 판매하지 않으며, 독립적 상업 목적으로 제3자에게 제공하지 않습니다. 필요한 서버 호스팅 및 기술 서비스를 제공하기 위해 관련 인프라 서비스 제공자가 자신의 의무 범위 내에서 필요한 기술 정보에 접근할 수 있으나, 당사는 해당 정보를 독립적인 광고, 마케팅, 프로파일링 또는 관련 없는 상업적 목적으로 사용하도록 권한을 부여하지 않습니다. 다만 서비스 제공자는 자체 서비스 약관 및 관련 법률에 따라 호스팅 및 네트워크 서비스를 운영, 보호, 유지하는 데 필요한 제한적인 인프라 및 운영 메타데이터를 처리할 수 있습니다. 로그인 상태와 이메일 주소는 기기 로컬 환경설정에 저장되며, 액세스 토큰, 리프레시 토큰, 사용자 ID 및 기기 ID는 iOS 시스템 키체인에 저장됩니다. 당사는 로그에 비밀번호, 토큰 또는 자격 증명을 출력하지 않습니다.</p>
        <h3>1.3 네트워크 연결, 사용 통계 및 원격 측정</h3>
        <p>노드 선택, 사용 통계 및 서비스 품질 모니터링을 제공하기 위해 본 애플리케이션은 연결 시각, 연결 해제 시각, 사용 시간, 선택한 서버 노드, 프로토콜 유형, 연결 상태 및 트래픽 통계를 로컬에 기록합니다. 귀하의 동의를 받은 경우 제한적인 연결 품질 통계가 서버로 업로드됩니다. 업로드 요청에 인증된 세션 자격 증명이 사용되므로 이 통계는 귀하의 사용자 계정과 연결될 수 있습니다. 업로드 항목에는 통계 시간 구간, 노드 식별자, 프로토콜, 연결 성공 또는 실패, 핸드셰이크 지연, 왕복 지연, 연결 끊김 횟수, 오류 코드 및 업로드/다운로드 바이트 수가 포함됩니다.</p>
        <p>이러한 기술 통계는 오직 연결 성능 모니터링, 서비스 진단 및 운영 유지보수에만 사용됩니다. 브라우징 기록, 방문한 웹사이트 주소, DNS 조회 내용 또는 복호화된 통신 내용은 포함되지 않습니다.</p>
        <p><strong>원격 측정과 계정 연결</strong></p>
        <p>동의를 받은 후 WhaleSpeed는 제한적인 VPN 연결 이벤트와 연결 품질 지표를 주기적으로 서버로 업로드합니다.</p>
        <p>원격 측정에는 연결 시작 이벤트, 연결 및 해제 상태, 연결 지속 시간, VPN 노드 식별자, 연결 지연 시간, 왕복 지연 시간, 연결 끊김 횟수, 기술 오류 코드 및 집계된 트래픽 통계가 포함될 수 있습니다.</p>
        <p>원격 측정 요청 자체에는 사용자 ID, 이메일 주소, 장치 UUID, 설치 식별자 또는 IP 주소가 포함되지 않습니다. 그러나 업로드 요청은 인증된 세션 자격 증명을 사용하여 요청을 승인하므로, 서버 측에서는 해당 원격 측정이 관련 사용자 계정과 연결될 수 있습니다.</p>
        <p>당사는 이 정보를 VPN 서비스 운영, 연결 품질 모니터링, 기술 문제 해결, 서비스 신뢰성 및 인프라 성능 관리에만 사용하며, 앱 간 광고나 추적에는 사용하지 않습니다.</p>
        <h3>1.4 서버에서 전달하는 설정 정보</h3>
        <p>본 애플리케이션은 서버로부터 클라이언트 설정(서버 주소, 포트, 프로토콜 유형 등)을 가져와 로컬에서 서명과 무결성을 검증한 후에만 사용합니다. 설정 내용은 본 페이지에 공개되지 않으며 귀하의 개인 신상 정보를 포함하지 않습니다.</p>
        <h3>1.5 동의 상태 및 로컬 환경설정</h3>
        <p>당사는 개인정보 처리방침과 연결 전 안내에 대한 귀하의 동의 상태 및 언어 설정 등의 환경설정을 로컬에 저장합니다. 이러한 상태는 기능 흐름을 제어하는 데만 사용되며 브라우징 기록이나 통신 내용을 포함하지 않습니다.</p>
        <h3>1.6 VPN 사용 중 데이터 분류</h3>
        <table>
          <thead><tr><th>데이터 유형</th><th>처리 방식</th><th>보관 기간</th></tr></thead>
          <tbody>
            <tr><td>사용자 브라우징 기록</td><td>기록하지 않음</td><td>해당 없음</td></tr>
            <tr><td>사용자가 방문한 웹사이트 주소</td><td>기록하지 않음</td><td>해당 없음</td></tr>
            <tr><td>DNS 조회 내용</td><td>기록하지 않음</td><td>해당 없음</td></tr>
            <tr><td>복호화된 통신 내용</td><td>수집·보관하지 않음</td><td>해당 없음</td></tr>
            <tr><td>로그인 자격 증명 및 계정 식별자</td><td>키체인 / 로컬 환경설정</td><td>로그아웃, 탈퇴 또는 자격 증명 만료 시 삭제</td></tr>
            <tr><td>VPN 연결 상태</td><td>로컬 기록</td><td>본 정책에 명시된 기간</td></tr>
            <tr><td>연결 시각 및 시간</td><td>로컬 기록</td><td>본 정책에 명시된 기간</td></tr>
            <tr><td>노드, 프로토콜 및 지연</td><td>로컬 기록, 동의 후 제한적 원격 측정 업로드</td><td>본 정책에 명시된 기간</td></tr>
            <tr><td>업로드/다운로드 트래픽</td><td>로컬 기록, 동의 후 제한적 통계 업로드</td><td>본 정책에 명시된 기간</td></tr>
            <tr><td>기술 진단 데이터(IP /24 서브넷 및 경로 중복 제거)</td><td>기술적 중복 제거를 위해 처리되며 기술 요청 기록과 연결될 수 있음</td><td>최대 30일</td></tr>
            <tr><td>원격 측정 상세</td><td>기술 운영 통계</td><td>최대 7일</td></tr>
            <tr><td>원격 측정 집계</td><td>집계 통계</td><td>최대 90일</td></tr>
            <tr><td>로컬 실행 로그(메모리, 최대 3,000건)</td><td>기기에만 저장, 자동 업로드 안 함</td><td>현재 실행 중</td></tr>
            <tr><td>로컬 오류 로그 파일(디버깅 모드)</td><td>기기에만 저장, 자동 업로드 안 함</td><td>최대 7일</td></tr>
            <tr><td>클라우드 서비스 제공자의 인프라 및 운영 로그</td><td>제공자가 자사 약관 및 관련 법률에 따라 관리</td><td>제공자 정책에 따름</td></tr>
          </tbody>
        </table>
        <p>IP /24 서브넷 중복 제거는 완전한 익명화와 동일하지 않습니다. 따라서 당사는 이러한 데이터를 완전 익명 데이터가 아닌 "IP 서브넷 수준 중복 제거 기술 진단 데이터"로 표현합니다.</p>`,

      privacyS2: `<h2>2. VPN 연결 및 네트워크 데이터</h2>
        <p>본 애플리케이션은 암호화된 네트워크 터널을 통해 VPN 연결 서비스를 제공합니다.</p>
        <p>VPN 연결이 활성화되면 연결을 설정, 유지 및 운영하는 데 필요한 네트워크 패킷과 기술 라우팅 정보가 처리됩니다.</p>
        <p>당사는 사용자의 브라우징 기록, 방문한 웹사이트, DNS 조회 기록 또는 통신 내용을 고의로 수집, 기록 또는 보관하지 않습니다.</p>
        <p>당사는 복호화된 사용자 통신을 검사하거나 보관하지 않으며 사용자의 브라우징 활동 기록을 작성하지 않습니다.</p>
        <p>당사의 VPN 서버는 사용자가 요청한 VPN 연결 서비스를 제공하기 위해서만 네트워크 트래픽을 처리합니다. 당사는 VPN 트래픽 내용이나 브라우징 활동을 광고, 행동 분석 또는 무관한 마케팅 목적으로 사용하지 않습니다.</p>
        <p>귀하의 동의를 받은 경우 서비스 운영 및 유지보수를 위해 다음과 같은 제한적 기술 정보가 처리되거나 업로드될 수 있습니다:</p>
        <ul>
          <li>백엔드 통신에 필요한 기술 요청 정보;</li>
          <li>문제 해결에 사용되는 오류 및 비정상 요청 정보;</li>
          <li>노드 식별자, 프로토콜, 연결 결과, 핸드셰이크 지연, 왕복 지연, 연결 끊김 횟수 및 오류 코드;</li>
          <li>업로드 및 다운로드 바이트 수 등의 집계 트래픽 통계.</li>
        </ul>
        <p>제1.3절의 연결 품질 원격 측정과는 별개로, 당사 서버는 요청 중복 제거, 보안, 문제 해결 및 서비스 유지보수를 위해 IP 주소 서브넷(/24) 및 요청 경로를 포함한 제한적인 기술 진단 정보를 처리할 수 있습니다. 이 진단 정보는 제1.3절에 설명된 원격 측정 페이로드와 별개이며, 원격 측정 페이로드 자체에는 IP 주소가 포함되지 않습니다.</p>
        <p>이러한 기술 기록에는 사용자의 브라우징 기록, 방문한 웹사이트 주소 또는 통신 내용이 고의로 포함되지 않습니다.</p>`,

      privacyS3: `<h2>3. 정보 이용 방법</h2>
        <p>당사는 위 정보를 다음 목적으로만 사용합니다:</p>
        <ul>
          <li>게스트 로그인, 이메일 로그인, 토큰 갱신, 로그아웃 및 계정 탈퇴 제공;</li>
          <li>VPN 연결 및 네트워크 연결 제공, 설정, 유지 및 최적화;</li>
          <li>사용 가능한 네트워크 노드 설정 전달 및 VPN 연결 설정·유지·전환;</li>
          <li>각 노드의 네트워크 지연 측정으로 노드 선택 및 화면 표시 근거 제공;</li>
          <li>연결 시간, 트래픽 및 사용 이벤트를 로컬에서 집계하여 사용 통계 화면 생성;</li>
          <li>기기 목록 표시, 의견 피드백 처리 및 앱 버전 확인;</li>
          <li>문제 해결, 서비스 보안 확보 및 집계 원격 측정 기반 용량 계획;</li>
          <li>개인정보 처리방침 및 연결 전 안내에 대한 동의 상태 저장으로 기능 흐름 제어.</li>
        </ul>
        <p>당사는 귀하의 동의 없이 위 정보를 다른 목적으로 사용하지 않습니다.</p>`,

      privacyS4: `<h2>4. 권한 및 기기 기능</h2>
        <p>네트워크 연결 최적화 기능을 구현하기 위해 본 애플리케이션은 다음 시스템 권한 또는 기능을 요청합니다:</p>
        <ul>
          <li><strong>네트워크 확장(Packet Tunnel Provider)</strong>: VPN 터널을 생성하고 설정에 따라 네트워크 트래픽을 전달합니다. 터널은 시스템 NetworkExtension 프로세스가 보유하므로 앱을 종료해도 자동으로 연결이 끊기지 않습니다.</li>
          <li><strong>App Group 공유 저장소</strong>: 앱과 네트워크 확장 간에 설정과 상태를 공유하며 경로는 <code>group.com.xinyao.whalespeed</code>입니다.</li>
          <li><strong>알림 권한</strong>: 연결 상태나 이상을 알려야 할 때 요청하며 시스템 설정에서 끌 수 있습니다.</li>
          <li><strong>로컬 네트워크 접근</strong>: 네트워크 상태 및 노드 연결성 확인에 사용됩니다.</li>
        </ul>
        <p>iOS "설정"에서 언제든 관련 권한을 철회할 수 있으나, 철회 후 해당 기능을 사용할 수 없습니다.</p>`,

      privacyS5: `<h2>5. 정보 저장 및 보안</h2>
        <ul>
          <li>기기 식별자, 액세스 토큰, 리프레시 토큰 및 사용자 ID는 시스템 제공 접근 제어로 보호되는 iOS 시스템 키체인에 저장됩니다. 귀하의 동의가 있는 경우 로그인 비밀번호도 기기 키체인에 저장될 수 있으며, 서버에서는 비밀번호를 안전한 해시 형태로만 저장하고 평문으로 저장하지 않습니다.</li>
          <li>이메일 주소, 로그인 상태, 개인정보 동의 상태 및 언어 설정은 기기 로컬 환경설정에 저장됩니다.</li>
          <li>설정 캐시, 연결 세션 기록, 사용 이벤트 및 업로드 대기 원격 측정 데이터는 App Group 컨테이너 내 로컬 파일과 SQLite 데이터베이스에 저장됩니다.</li>
          <li>VPN 트래픽은 암호화된 터널을 통해 전송됩니다. 당사는 VPN 서버에 복호화된 사용자 통신을 저장하지 않습니다.</li>
          <li>업무 요청은 시스템 인증서 검증을 사용하는 HTTPS로 전송되며, 클라이언트 설정은 서명과 무결성 검증을 추가로 거칩니다. 당사는 검증되지 않은 서버 설정을 수용하지 않습니다.</li>
          <li>당사는 트래픽 미러링, VPN 접근 로그 내보내기 또는 호스팅 제공자를 통한 제3자 로그 관리 서비스를 활성화하지 않습니다.</li>
          <li>로그에는 문제 해결을 위해 requestId가 보관되지만 비밀번호, 토큰, 기기 ID, UUID 또는 기타 자격 증명은 출력하지 않습니다.</li>
        </ul>
        <p>이러한 조치에도 불구하고 인터넷 전송과 기기 저장은 절대적으로 안전하다고 보장할 수 없습니다. 기기를 안전하게 유지하고 탈옥이나 악성 소프트웨어 설치를 피해 주시기 바랍니다.</p>`,

      privacyS6: `<h2>6. 기술 로그 및 데이터 보관</h2>
        <p>당사는 기술 정보의 수집과 보관을 최소화합니다:</p>
        <ol>
          <li><strong>기술 진단 기록</strong>: 비정상 요청과 서비스 오류 기록은 IP 서브넷(/24) 및 요청 경로로 중복 제거되어 최대 30일간 보관되며 문제 해결과 서비스 유지보수에만 사용됩니다.</li>
          <li><strong>원격 측정 상세</strong>: 서비스 성능 모니터링과 운영 문제 진단을 위해 최대 7일간 보관됩니다.</li>
          <li><strong>원격 측정 집계</strong>: 서비스 성능 분석과 인프라 용량 계획을 위해 최대 90일간 보관됩니다.</li>
          <li><strong>로컬 실행 로그</strong>: 기기 메모리에 최대 3,000건까지 보관되며 기기에서만 열람, 복사 또는 삭제할 수 있고 자동 업로드되지 않습니다.</li>
          <li><strong>로컬 오류 로그 파일</strong>: 문제 해결을 위해 디버깅 모드에서 임시로 로컬 파일에 기록되는 경우 최대 7일간 보관 후 삭제되며, 일반 사용 중에는 영구 저장되지 않습니다.</li>
          <li><strong>업로드 대기 원격 측정</strong>: 업로드 성공 또는 무효한 응답(예: 파라미터 오류 또는 인증되지 않은 요청)을 받으면 삭제됩니다. 일시적인 네트워크 또는 서버 실패는 다음 사용 가능한 네트워크 환경에서 재시도할 수 있도록 로컬 데이터베이스에 보관됩니다. 현재 대기 중인 원격 측정 데이터에는 정해진 최대 보관 기간이 없으며, 위 삭제 조건이 발생하거나 관련 로컬 앱 데이터가 별도로 삭제될 때까지 저장될 수 있습니다.</li>
          <li><strong>로컬 연결 및 사용 기록</strong>: 사용 통계를 위해 로컬 데이터베이스에 저장됩니다. 앱 제거 시 일반적으로 앱 데이터와 함께 삭제되나 키체인의 식별자와 자격 증명은 유지될 수 있습니다.</li>
        </ol>
        <p>당사는 VPN 브라우징 활동, 방문한 웹사이트 주소 또는 사용자 통신 내용을 고의로 보관하지 않습니다.</p>
        <p>위 보관 기간은 구체적인 기간이 명시된 데이터 범주에 적용됩니다. 업로드 대기 원격 측정 데이터는 위에 설명된 별도의 재시도 및 삭제 절차를 따르며 현재 정해진 최대 보관 기간이 없습니다. 관련 법률이 달리 요구하는 경우는 예외입니다.</p>`,

      privacyS7: `<h2>7. 인프라 및 클라우드 호스팅</h2>
        <p>WhaleSpeed는 제어 평면 서비스와 VPN 서버 노드를 운영하기 위해 클라우드 인프라를 사용합니다.</p>
        <p><strong>제어 평면 인프라:</strong></p>
        <p>미국 캘리포니아주 로스앤젤레스에 위치한 RainYun(광저우룬위과기유한공사) KVM 클라우드 서버.</p>
        <p><strong>VPN 서버 인프라:</strong></p>
        <p>독일에 위치한 RainYun(광저우룬위과기유한공사) KVM 클라우드 서버.</p>
        <p>RainYun은 제어 평면 서비스와 VPN 서버 노드 모두에 가상 머신 호스팅과 네트워크 연결 인프라를 제공합니다.</p>
        <p>RainYun은 오직 인프라 호스팅 및 네트워크 연결 제공자로서만 역할을 합니다. WhaleSpeed의 VPN 서비스 운영, 사용자 인증 또는 애플리케이션 수준의 비즈니스 로직에 관여하지 않으며, 사용자의 애플리케이션 계정이나 자격 증명을 관리하지 않습니다.</p>
        <p>기반 인프라 제공자로서 RainYun은 가상 머신 환경과 기반 네트워크 인프라에 대해 기술적인 관리 권한을 가질 수 있습니다. 정상적인 네트워크 운영 중에는 출발지·목적지 IP 주소, 연결 타임스탬프 및 트래픽량과 같은 특정 네트워크 전송 메타데이터가 인프라 수준에서 기술적으로 관찰될 수 있습니다.</p>
        <p>VPN 트래픽은 사용자 기기와 VPN 서버 간의 암호화된 터널을 통해 전송됩니다. 당사는 RainYun이 복호화된 사용자 통신을 검사, 수집 또는 사용하도록 권한을 부여하지 않습니다. 트래픽 미러링이나 제3자 VPN 트래픽 로그 내보내기를 설정하지 않았습니다.</p>
        <p>호스팅 제공자가 유지하는 인프라 및 플랫폼 운영 로그는 자체 서비스 약관과 관련 법률에 따라 관리됩니다.</p>
        <p>당사는 데이터 수집과 보관을 최소화하도록 자사 시스템을 설정합니다. VPN 서버에 사용자의 브라우징 기록, 방문한 웹사이트 주소, DNS 조회 기록 또는 통신 내용을 고의로 보관하지 않습니다.</p>`,

      privacyS8: `<h2>8. 제3자 데이터 공유</h2>
        <p>당사는 사용자 데이터를 판매하지 않으며, 독립적인 광고, 마케팅, 프로파일링 또는 그 밖의 독립적 상업 목적으로 제3자에게 제공하지 않습니다. 클라우드 서비스 제공자는 인프라 호스팅 의무에 따라 필요한 기술 정보를 처리합니다. 당사는 인프라 제공자가 사용자 정보를 독립적인 광고, 마케팅, 프로파일링 또는 무관한 상업 목적으로 사용하도록 권한을 부여하지 않습니다.</p>
        <p>RainYun(광저우룬위과기유한공사)은 미국 로스앤젤레스에 호스팅되는 제어 평면 서비스와 독일에 호스팅되는 VPN 서버 노드 모두의 클라우드 인프라 제공자입니다.</p>
        <p>RainYun은 자체 호스팅 및 네트워크 서비스를 운영, 보호 및 유지보수하는 데 필요한 범위 내에서 자체 서비스 약관 및 관련 법률에 따라 제한적인 인프라 및 운영 메타데이터를 독립적으로 처리할 수 있습니다.</p>
        <p>기반 인프라 관리 권한으로 인해 RainYun은 정상적인 인프라 운영의 일환으로 출발지·목적지 IP 주소, 연결 타임스탬프 및 트래픽량을 포함한 제한적 네트워크 전송 메타데이터를 기술적으로 관찰할 수 있습니다.</p>
        <p>당사는 RainYun에게 사용자의 브라우징 기록, 방문한 웹사이트 주소, DNS 조회 기록, 복호화된 통신 내용 또는 VPN 활동 로그를 독립적 사용 목적으로 제공하지 않습니다.</p>
        <p>당사는 트래픽 미러링을 설정하거나 제3자 VPN 트래픽 로그 내보내기를 권한 부여하지 않습니다. 호스팅 제공자가 독립적으로 유지하는 모든 인프라 운영 로그는 자사 서비스 약관과 관련 법률의 적용을 받습니다.</p>
        <p>본 버전에는 제3자 광고 SDK가 없으며 IDFA, 광고 추적 또는 앱 간 추적을 활성화하지 않습니다. 당사는 귀하의 개인정보를 판매하지 않으며, 독립적인 광고, 마케팅 또는 그 밖의 독립적 상업 목적으로 제3자에게 제공하지 않습니다.</p>`,

      privacyS9: `<h2>9. 계정 로그인, 로그아웃 및 탈퇴</h2>
        <p>본 버전은 게스트 로그인과 이메일 로그인을 제공합니다. 로그인 요청에는 설치 식별자, 플랫폼 유형 및 앱 버전이 포함되며 이메일 로그인에는 입력하신 이메일 주소와 비밀번호가 추가로 포함됩니다. 로그인이 성공하면 서버는 액세스 토큰, 리프레시 토큰, 기기 ID 및 사용자 ID를 반환합니다.</p>
        <p>설정에서 로그아웃할 수 있습니다. 로그아웃은 현재 서버 토큰을 무효화하고 로컬 이메일과 비밀번호를 지운 뒤 새 게스트 로그인 상태를 설정합니다. 로그아웃은 계정 탈퇴와 다릅니다.</p>
        <p>앱에서 제공하는 계정 탈퇴 절차나 아래 연락처를 통해 계정 탈퇴를 요청할 수 있습니다. 당사는 신원을 확인한 후 관련 법률이 보관을 요구하는 기록을 제외하고 계정과 관련된 개인정보 및 계정 기록을 삭제하거나 익명화합니다. 계정 탈퇴가 완료되면 원래 이메일 주소와 삭제된 사용자 ID 간의 연결을 서버에서 삭제하며, 해당 계정으로 더 이상 로그인할 수 없습니다.</p>
        <p><strong>계정 탈퇴와 식별자 보존</strong></p>
        <p>계정 탈퇴 요청이 완료되면:</p>
        <ul>
          <li>연결된 사용자 ID(User ID)는 무효화되고 삭제된 것으로 표시됩니다.</li>
          <li>설치 식별자와 삭제된 사용자 ID 간의 연결이 해제됩니다.</li>
<li>서버에서 기존 이메일 주소와 삭제된 사용자 ID 간의 연결이 삭제됩니다.</li>
          <li>설치 식별자 자체는 기기 수준 식별과 서비스 연속성을 위해 별도로 보존될 수 있습니다.</li>
          <li>삭제된 계정과 관련된 계정 정보 및 개인 데이터는 본 정책에 명시된 보관 요구사항에 따라 삭제되거나 처리됩니다.</li>
          <li>동일한 이메일 주소로 다시 가입하시면 새로운 사용자 ID가 생성되며 이전에 삭제된 계정을 복원하지 않습니다.</li>
        </ul>
        <p>설치 식별자를 보존한다고 해서 삭제된 사용자 ID 또는 삭제된 계정이 재활성화되는 것은 아닙니다.</p>`,

      privacyS10: `<h2>10. 개인정보 팝업 및 동의 상태</h2>
        <p>본 버전은 최초 실행 시 개인정보 처리방침 팝업을 표시하여 읽고 동의 여부를 선택하도록 합니다. 동의하지 않으시면 동의가 필요한 게스트 로그인, 버전 확인 및 원격 측정 업로드를 시작하지 않습니다.</p>
        <p>최초 VPN 연결 전에 앱은 연결 전 개인정보 안내를 표시합니다. 동의하지 않으시면 VPN 연결을 설정하지 않습니다.</p>
        <p>귀하의 동의 상태는 기기 로컬 환경설정에만 저장되며 서버로 업로드되지 않습니다. 아래 연락처 이메일을 통해 선택적 원격 측정 업로드에 대한 동의를 언제든 철회할 수 있습니다. 철회 후에는 애플리케이션이 동의에 의존하는 원격 측정의 수집 및 업로드를 중단합니다. 이미 업로드된 기록은 본 정책에 명시된 보관 기간 및 삭제 절차에 따라 처리됩니다. 철회 이전에 로컬에 대기되었으나 아직 성공적으로 업로드되지 않은 원격 측정은 더 이상 전송되지 않습니다.</p>`,

      privacyS11: `<h2>11. 기기 목록, 의견 피드백 및 버전 확인</h2>
        <p><strong>기기 목록</strong>: 계정에 연결된 기기를 확인할 수 있도록 기기 ID, 플랫폼, 기기 모델, 앱 버전, 상태, 마지막 접속 시각 및 현재 기기 여부를 서버에 요청합니다. 이러한 기기 기록은 귀하의 계정과 연결되며, 귀하의 계정에 연결된 기기를 표시하고 관리하는 데 사용됩니다. 광고나 앱 간 추적에는 사용되지 않습니다. 본 버전에는 개별 기기 삭제 기능이 없습니다.</p>
        <p><strong>의견 피드백</strong>: 의견 피드백 화면의 입력 내용은 로컬에서만 검증 및 표시되며 자동으로 서버에 업로드되지 않습니다. 피드백을 전달하시려면 아래 연락처를 이용해 주세요.</p>
        <p><strong>버전 확인</strong>: 업데이트 필요 여부를 판단하기 위해 앱 버전, 빌드 번호 및 플랫폼 유형을 처리하며 App Store로 이동할 수 있습니다. 이 과정에서 통신 내용이나 브라우징 활동을 수집하지 않습니다.</p>
        <p><strong>로컬 로그</strong>: 로컬 로그는 메모리에 최대 3000개까지 보관되며 기기에서 열람, 복사 또는 삭제만 가능하고 자동 업로드되지 않습니다.</p>`,

      privacyS12: `<h2>12. 귀하의 권리</h2>
        <p>귀하는 다음과 같이 할 수 있습니다:</p>
        <ul>
          <li>현재 계정에서 로그아웃하거나 제9장에 따라 계정 탈퇴를 요청;</li>
          <li>시스템 설정에서 알림, 로컬 네트워크 등의 권한 철회;</li>
          <li>당사가 보유한 귀하 관련 정보의 열람, 정정 또는 삭제 요청 또는 동의 철회;</li>
          <li>기술 진단 또는 원격 측정 기록을 기기나 계정과 합리적으로 연결할 수 있는 경우 해당 기록 삭제 요청;</li>
          <li>iOS 키체인에 저장된 기기 식별자 제거 요청;</li>
          <li>아래 연락 채널을 통해 데이터 삭제 요청 또는 개인정보 문의 제출.</li>
        </ul>
        <p>당사는 신원 확인 후 합리적인 기간 내에 요청을 처리합니다.</p>`,

      privacyS13: `<h2>13. 아동의 개인정보</h2>
        <p>본 애플리케이션은 만 14세 미만 아동을 대상으로 하지 않으며 아동의 개인 정보를 고의로 수집하지 않습니다. 오수집 사실을 발견하면 즉시 삭제합니다. 보호자가 아동이 개인 정보를 제공한 사실을 발견한 경우 아래 연락처로 문의해 주세요.</p>`,

      privacyS14: `<h2>14. 정책 업데이트 및 문의</h2>
        <p>당사는 기능 조정이나 법률 요구에 따라 본 정책을 업데이트할 수 있습니다. 업데이트된 버전은 앱 내 또는 본 페이지에 게시되고 업데이트 날짜가 표시됩니다. 중요한 변경은 적절한 방법으로 별도 안내합니다.</p>
        <p>본 정책에 관해 질문, 의견, 불만 또는 데이터 삭제 요청이 있으시면 다음으로 연락해 주세요:</p>
        <div class="contact-box">
          Curvature Engine International Limited<br>
          이메일: <a href="mailto:qlyqguoji.service@gmail.com">qlyqguoji.service@gmail.com</a><br>
          전화: <a href="tel:+85257630643">+852 57630643</a><br>
          등록 주소: 홍콩
        </div>
        <p style="margin-top:10px">이메일을 받는 대로 최대한 신속히 회신하겠습니다.</p>`,

      termsTocList: `<li><a href="#s1">서비스 설명</a></li>
<li><a href="#s2">계정 및 로그인</a></li>
<li><a href="#s3">이용 규칙</a></li>
<li><a href="#s4">네트워크 및 기기 요구사항</a></li>
<li><a href="#s5">지식재산권</a></li>
<li><a href="#s6">책임 면책</a></li>
<li><a href="#s7">서비스 변경 및 종료</a></li>
<li><a href="#s8">분쟁 해결 및 기타</a></li>
<li><a href="#s9">문의하기</a></li>`,

      termsS1: `<h2>1. 서비스 설명</h2>
<p>1.1 WhaleSpeed(이하 "본 서비스")은 Curvature Engine International Limited가 제공하는 VPN 기반 네트워크 연결 최적화 도구로, 시스템이 제공하는 VPN 암호화 터널 기술을 통해 보안 채널을 구축하여 네트워크 연결의 품질과 안정성을 개선합니다.</p>
<p>1.2 본 서비스는 네트워크 채널과 연결 관리 기능만을 제공합니다. 당사는 채널을 통해 접근하는 제3자 콘텐츠에 대해 책임지지 않으며 본 서비스 제공으로 인해 제3자 콘텐츠의 제공자나 게시자가 되지 않습니다.</p>
<p>1.3 본 서비스는 네트워크 환경, 기기 상태, 노드 가용성, 또는 적용 가능한 법령·규제 요구사항·서비스 정책 제한으로 인해 연결 실패, 속도 변동 또는 중단이 발생할 수 있습니다. 당사는 중단 없는 서비스, 지연 없는 서비스 또는 모든 네트워크 환경에 완전히 적합함을 보장하지 않습니다.</p>`,

      termsS2: `<h2>2. 계정 및 로그인</h2>
<p>2.1 본 버전은 게스트 로그인과 이메일 등록 및 로그인을 제공합니다. 이메일로 등록하거나 로그인할 때 제출한 이메일 주소와 비밀번호는 암호화된 연결을 통해 주 제어 서버로 전송되어 인증 및 계정 관리에 사용됩니다. 서버에서는 비밀번호를 안전한 해시(hash) 형태로만 저장하며 평문으로 저장하지 않습니다. 귀하의 동의가 있는 경우에만 로그인 비밀번호가 기기의 iOS 시스템 키체인에도 저장되어 재로그인을 지원할 수 있습니다. 당사는 귀하의 이메일 주소, 비밀번호 또는 관련 계정 정보를 판매하지 않으며, 독립적 상업 목적으로 제3자에게 제공하지 않습니다. 필요한 서버 호스팅 및 기술 서비스를 제공하기 위해 관련 인프라 서비스 제공자가 자신의 의무 범위 내에서 필요한 기술 정보에 접근할 수 있으나, 당사는 해당 정보를 독립적인 광고, 마케팅, 프로파일링 또는 관련 없는 상업적 목적으로 사용하도록 권한을 부여하지 않습니다. 다만 서비스 제공자는 자체 서비스 약관 및 관련 법률에 따라 호스팅 및 네트워크 서비스를 운영, 보호, 유지하는 데 필요한 제한적인 인프라 및 운영 메타데이터를 처리할 수 있습니다.</p>
<p>2.2 앱 실행 시 이메일 로그인을 선택하지 않으면 기기 설치 식별자(installId)로 서버에 게스트 계정을 자동 등록하거나 복원하고 액세스 토큰을 발급합니다. 액세스 토큰, 기기 ID 및 사용자 ID는 기기 키체인에 저장되어 기기를 식별하고 서비스를 유지합니다. 설치 식별자 자체는 귀하의 실제 신원을 직접적으로 드러내지 않으나, 귀하의 게스트 계정 및 관련 서비스 기록과 연결될 수 있습니다. 앱을 제거해도 키체인의 설치 식별자는 삭제되지 않습니다. 다만 이전에 계정 탈퇴를 완료한 적이 있다면 서버는 설치 식별자와 삭제된 사용자 ID 간의 연결을 해제한 상태이므로, 동일한 설치 식별자로 이후에 실행해도 삭제된 계정은 복원되지 않으며, 게스트 기능을 다시 이용하려면 앱의 게스트 로그인 절차를 다시 진행해야 합니다.</p>
<p>2.3 설정에서 로그아웃할 수 있으며 로그아웃 후 앱은 게스트 로그인으로 돌아갑니다. 애플리케이션 내에서 제공하는 계정 탈퇴 기능 또는 아래 연락처를 통해 계정 탈퇴를 요청할 수 있습니다. 계정 탈퇴는 로그아웃과 다르며, 탈퇴 후에는 해당 계정을 더 이상 사용할 수 없습니다.</p>
<p>2.4 기기를 안전하게 관리할 책임은 귀하에게 있습니다. 기기 분실, 탈옥, 악성 소프트웨어 설치 또는 자격 증명의 능동적 유출로 인한 손실은 귀하의 책임입니다.</p>
<p>2.5 귀하는 본 서비스 이용에 사용하는 기기와 네트워크 환경을 합법적으로 보유하고 사용할 권한이 있음을 확인합니다. 조직을 대표하여 서비스를 사용하는 경우 해당 조직의 권한을 획득했음을 확인합니다.</p>`,

      termsS3: `<h2>3. 이용 규칙</h2>
<p>귀하는 본 서비스를 사용할 때 관련 법규를 준수하고 다음 행위를 하지 않을 것을 약속합니다:</p>
<ol>
<li>본 서비스를 이용한 불법, 침해, 괴롭힘, 사기, 바이러스 또는 악성 소프트웨어 유포 행위;</li>
<li>무단으로 네트워크, 서버 또는 타인의 기기에 접근, 스캔, 공격 또는 방해;</li>
<li>거주 지역의 법률, 규제 요구사항 또는 제3자 서비스 약관 위반;</li>
<li>본 서비스의 보안 메커니즘 우회, 요청 위조, 리버스 엔지니어링 또는 서버 자격 증명과 서명 키 획득 시도;</li>
<li>자동화된 크롤링, 대역폭 남용 또는 다른 사용자의 정상 이용에 영향을 주는 행위.</li>
</ol>
<p>위 규칙을 위반한 경우 당사는 귀하에 대한 서비스 제한 또는 종료 권한을 가지며 관련 책임을 추구할 권리를 보유합니다.</p>`,

      termsS4: `<h2>4. 네트워크 및 기기 요구사항</h2>
<p>4.1 본 서비스는 iOS가 제공하는 네트워크 확장(VPN) 권한이 필요합니다. 최초 연결 시 시스템이 권한 요청을 표시하며 허용 또는 거부할 수 있습니다. 거부하면 해당 기능을 사용할 수 없습니다.</p>
<p>4.2 본 서비스는 시스템 VPN 채널을 통해 동작합니다. 터널은 시스템 프로세스가 보유하므로 앱을 종료하거나 강제 종료해도 연결이 유지될 수 있습니다. 앱 내 또는 시스템 VPN 설정에서 연결을 끊을 수 있습니다.</p>
<p>4.3 연결 상태, 서버 선택 및 사용 통계는 로컬 저장소와 시스템 상태에 의존합니다. 앱 데이터 삭제, 앱 제거 또는 기기 변경 시 통계 기록이 손실됩니다.</p>
<p>4.4 본 앱은 광고, 행동 프로파일링, 교차 서비스 추적 또는 독립적 상업 목적으로 데이터를 사용하지 않습니다. 처리 데이터의 유형과 보관 방식은 《개인정보 처리방침》에 명시되어 있습니다.</p>`,

      termsS5: `<h2>5. 지식재산권</h2>
<p>5.1 본 애플리케이션과 서버 소프트웨어, 인터페이스 디자인, 아이콘, 문구, 설정 및 관련 기술 자료의 권리는 Curvature Engine International Limited 또는 해당 권리자에게 있으며 지식재산권 법률의 보호를 받습니다.</p>
<p>5.2 서면 허가 없이 복제, 수정, 디컴파일, 역어셈블리, 배포, 판매 또는 상업적 목적으로 사용할 수 없습니다.</p>
<p>5.3 본 애플리케이션이 사용하는 오픈 소스 구성 요소는 각각의 라이선스에 따라 사용되며 관련 고지가 소프트웨어와 함께 제공됩니다.</p>`,

      termsS6: `<h2>6. 책임 면책</h2>
<p>6.1 본 서비스는 "있는 그대로" 제공됩니다. 법률이 허용하는 최대 범위에서 당사는 서비스가 항상 사용 가능하고 안전하며 오류가 없거나 귀하의 특정 요구를 충족한다고 보장하지 않습니다.</p>
<p>6.2 천재지변, 네트워크 장애, 통신 사업자 제한, 정부 행위, 기기 하드웨어 고장을 포함하되 이에 국한되지 않는 불가항력으로 인한 서비스 중단이나 데이터 손실에 대해 당사는 책임지지 않습니다.</p>
<p>6.3 본 서비스를 통해 접근하는 제3자 웹사이트, 앱 또는 서비스의 내용과 행위는 해당 제3자의 책임입니다. 당사는 제3자 콘텐츠의 합법성, 정확성 또는 안전성에 대해 책임지지 않습니다.</p>
<p>6.4 귀하는 스스로 판단하여 합법적인 네트워크 서비스를 이용해야 합니다. 관련 법률이나 제3자 약관을 위반하는 방식으로 서비스를 사용함으로써 발생하는 책임은 귀하가 부담합니다.</p>`,

      termsS7: `<h2>7. 서비스 변경 및 종료</h2>
<p>7.1 당사는 운영, 기술 또는 법률상의 이유로 서비스 전부 또는 일부 기능을 조정, 중단 또는 종료할 수 있으며 앱 내 안내나 본 페이지로 공지합니다.</p>
<p>7.2 귀하는 언제든 서비스 사용을 중단하거나 연결을 끊거나 설정에서 로그아웃할 수 있습니다. 또한 앱 내 계정 탈퇴 절차를 통해 탈퇴를 요청하거나 아래 연락처를 통해 계정 탈퇴 및 설치 식별자 삭제를 요청할 수 있습니다. 앱을 제거해도 키체인의 설치 식별자는 자동 삭제되지 않습니다. 이전에 계정을 탈퇴한 적이 없다면 재설치해도 동일한 게스트 계정으로 식별되지만, 계정 탈퇴를 완료했다면 재설치해도 삭제된 계정은 복원되지 않으며, 게스트 기능을 다시 이용하려면 앱의 게스트 로그인 절차를 다시 진행해야 합니다. 키체인의 설치 식별자를 완전히 제거하려면 아래 연락처로 문의해 주세요.</p>
<p>7.3 서비스 종료 후에도 제5조(지식재산권), 제6조(책임 면책), 제8조(분쟁 해결) 및 그 성격상 계속 유효해야 하는 조항은 유효합니다.</p>`,

      termsS8: `<h2>8. 분쟁 해결 및 기타</h2>
<p>8.1 본 약관의 체결, 이행, 해석 및 분쟁 해결에는 중화인민공화국 홍콩 특별행정구 법률(충돌법 규칙 불문)이 적용됩니다.</p>
<p>8.2 본 약관으로 인한 분쟁은 먼저 우호적 협상으로 해결하고 협상이 안 될 경우 관할권이 있는 법원에 제출합니다.</p>
<p>8.3 본 약관의 어느 조항이 무효 또는 집행 불가능하다고 판정되더라도 나머지 조항은 계속 유효합니다.</p>
<p>8.4 당사는 법률이나 업무 필요에 따라 본 약관을 업데이트할 수 있습니다. 업데이트된 버전은 날짜와 함께 본 페이지에 게시되며 계속 사용하면 업데이트된 약관에 동의한 것으로 간주됩니다.</p>`,

      termsS9: `<h2>9. 문의하기</h2>
<div class="contact-box">
Curvature Engine International Limited<br>
이메일: <a href="mailto:qlyqguoji.service@gmail.com">qlyqguoji.service@gmail.com</a><br>
전화: <a href="tel:+85257630643">+852 57630643</a><br>
등록 주소: 홍콩
</div>
<p style="margin-top:10px">본 약관에 관해 질문이 있으시면 위 연락처로 문의해 주세요.</p>`
    },
    ru: {
      langSwitchLabel: `Выбор языка`,
      pageTitleIndex: `WhaleSpeed — Правовые условия`,
      pageTitlePrivacy: `Политика конфиденциальности — WhaleSpeed`,
      pageTitleTerms: `Условия использования — WhaleSpeed`,
      subtitleIndex: `Curvature Engine International Limited · Правовые условия`,
      subtitlePrivacy: `WhaleSpeed · Политика конфиденциальности`,
      subtitleTerms: `WhaleSpeed · Условия использования`,
      navOverview: `Обзор`,
      navPrivacy: `Конфиденциальность`,
      navTerms: `Условия использования`,
      metaApp: `Приложение`,
      metaOperator: `Оператор`,
      metaEffective: `Дата вступления в силу`,
      metaUpdated: `Последнее обновление`,
      dateValue: `28 декабря 2026 г.`,
      privacyEffectiveDate: `18 декабря 2026 г.`,
      privacyDate: `28 декабря 2026 г.`,
      companyName: `Curvature Engine International Limited`,
      footerRights: `Все права защищены.`,
      footerContactLabel: `Эл. почта:`,
      footerPhoneLabel: `Телефон:`,
      footerViewPrivacy: `Политика конфиденциальности`,
      footerViewTerms: `Условия использования`,
      footerBackOverview: `Вернуться к обзору`,
      toc: `Содержание`,
      backTopAria: `Наверх`,
      entryPrivacyTitle: `Политика конфиденциальности`,
      entryPrivacyDesc: `Как мы собираем, используем, храним и защищаем вашу информацию`,
      entryTermsTitle: `Условия использования`,
      entryTermsDesc: `Условия, которые нужно прочитать и принять перед использованием сервиса`,
      privacyNote: `В настоящей политике объясняется, как WhaleSpeed (далее «Приложение») обрабатывает вашу информацию. Приложение предоставляет вход в аккаунт, удаление аккаунта, VPN-подключение, выбор узлов, список устройств, статистику использования, обратную связь и проверку версий. Мы не записываем действия пользователя в браузере или содержимое сетевого трафика, однако с вашего согласия обрабатываем ограниченную телеметрию качества соединения, которая может быть связана с вашим аккаунтом через аутентифицированный сеанс, используемый для запросов на загрузку, а также отдельные технические диагностические записи, которые могут включать информацию на уровне подсети IP (/24) и оставаться связанными с техническими записями запросов. В данной версии отсутствуют страница членства, функции подписки и встроенные покупки.`,
      termsNote: `Добро пожаловать в WhaleSpeed. Перед использованием внимательно прочитайте и поймите настоящее Соглашение. Загружая, устанавливая или используя Приложение, вы подтверждаете, что прочитали и согласны соблюдать настоящее Соглашение и Политику конфиденциальности. Если вы не согласны, прекратите использование.`,

      privacyTocList: `<li><a href="#s1">Какие данные мы собираем</a></li>
        <li><a href="#s2">VPN-подключение и сетевые данные</a></li>
        <li><a href="#s3">Как мы используем данные</a></li>
        <li><a href="#s4">Разрешения и возможности устройства</a></li>
        <li><a href="#s5">Хранение и безопасность данных</a></li>
        <li><a href="#s6">Технические журналы и хранение данных</a></li>
        <li><a href="#s7">Инфраструктура и облачный хостинг</a></li>
        <li><a href="#s8">Передача данных третьим лицам</a></li>
        <li><a href="#s9">Вход, выход и удаление аккаунта</a></li>
        <li><a href="#s10">Уведомления о конфиденциальности и статус согласия</a></li>
        <li><a href="#s11">Список устройств, обратная связь и проверка версий</a></li>
        <li><a href="#s12">Ваши права</a></li>
        <li><a href="#s13">Детская конфиденциальность</a></li>
        <li><a href="#s14">Обновления политики и контакты</a></li>`,

      privacyS1: `<h2>1. Какие данные мы собираем</h2>
        <h3>1.1 Идентификатор устройства</h3>
        <p><strong>Идентификатор установки и гостевые аккаунты</strong></p>
        <p>При первом запуске Приложение создаёт уникальный идентификатор установки (installId) и сохраняет его в системном хранилище Keychain для идентификации экземпляра установки приложения, регистрации гостевого аккаунта, поддержания преемственности аккаунта и управления устройствами.</p>
        <p>Сам по себе идентификатор установки не раскрывает прямо вашу реальную личность. Однако, пока ваш гостевой аккаунт активен, он может быть связан с вашим гостевым аккаунтом и соответствующими записями сервиса.</p>
        <p>Когда вы запрашиваете удаление аккаунта, мы делаем связанный User ID недействительным и удаляем связь между этим User ID и идентификатором установки. Сам идентификатор установки может сохраняться для идентификации на уровне устройства и преемственности сервиса, но он больше не будет связан с удалённым User ID и не будет использоваться для восстановления удалённого аккаунта.</p>
        <p>Если после удаления аккаунта вы повторно зарегистрируетесь с тем же адресом электронной почты, будет создан новый User ID. Новый аккаунт будет рассматриваться как отдельный и не будет автоматически восстанавливать удалённый аккаунт или связанные с ним записи.</p>
        <h3>1.2 Данные аккаунта и входа</h3>
        <p>Данная версия предлагает гостевой вход, а также регистрацию и вход по электронной почте. Указанные вами адрес электронной почты и пароль передаются по зашифрованному соединению на наш главный сервер управления для аутентификации и управления аккаунтом. Сервер хранит пароль только в виде безопасного хэша, а не в открытом виде; с вашего согласия пароль также может сохраняться в системном Keychain iOS на вашем устройстве для повторного входа. Мы не продаём ваш адрес электронной почты, пароль или связанные данные аккаунта и не передаём их третьим лицам для независимых коммерческих целей. Для предоставления необходимого хостинга серверов и технических услуг соответствующие провайдеры инфраструктуры могут получать доступ к необходимой технической информации в рамках своих обязанностей, однако мы не уполномочиваем их использовать такую информацию для независимой рекламы, маркетинга, профилирования или иных несвязанных коммерческих целей. При этом провайдер может обрабатывать ограниченные инфраструктурные и операционные метаданные, необходимые для эксплуатации, защиты и обслуживания своих хостинговых и сетевых услуг, в соответствии со своими условиями обслуживания и применимым законодательством. Статус входа и адрес электронной почты хранятся в локальных настройках устройства, а токен доступа, токен обновления, пользовательский ID и ID устройства — в системном Keychain iOS. Мы никогда не выводим пароли, токены или учётные данные в журналы.</p>
        <h3>1.3 Сетевые подключения, статистика использования и телеметрия</h3>
        <p>Для выбора узлов, статистики использования и мониторинга качества сервиса Приложение локально записывает время подключения, время отключения, длительность использования, выбранный узел, тип протокола, статус подключения и статистику трафика. С вашего согласия ограниченная статистика качества подключения загружается на наши серверы. Поскольку запрос на загрузку использует аутентифицированные учётные данные сессии, эта статистика может быть связана с вашим пользовательским аккаунтом. В загрузку входят временной интервал, идентификатор узла, протокол, успешность подключения, задержка handshake, задержка кругового пути, количество разрывов, коды ошибок и объём переданных и полученных байтов.</p>
        <p>Эта техническая статистика используется исключительно для мониторинга производительности соединения, диагностики сервиса и операционного обслуживания. Она не включает историю просмотров, адреса посещаемых веб-сайтов, содержимое DNS-запросов или расшифрованное содержимое коммуникаций.</p>
        <p><strong>Телеметрия и связь с аккаунтом</strong></p>
        <p>С вашего согласия WhaleSpeed периодически загружает на наши серверы ограниченные события VPN-подключений и показатели качества соединения.</p>
        <p>Телеметрия может включать события инициации подключения, статусы подключения и отключения, длительность соединения, идентификаторы VPN-узлов, задержку соединения, задержку кругового пути, количество отключений, технические коды ошибок и агрегированную статистику трафика.</p>
        <p>Телеметрический запрос не содержит в полезной нагрузке идентификаторов пользователей, адресов электронной почты, UUID устройств, идентификаторов установки или IP-адресов. Однако запрос на загрузку использует аутентифицированные учётные данные сессии для авторизации. В результате телеметрия может быть связана с соответствующим пользовательским аккаунтом на наших серверах.</p>
        <p>Мы используем эту информацию для эксплуатации VPN-сервиса, мониторинга качества соединения, технической диагностики, надёжности сервиса и управления производительностью инфраструктуры. Мы не используем её для межприложеческой рекламы или отслеживания.</p>
        <h3>1.4 Конфигурационная информация от сервера</h3>
        <p>Приложение получает клиентские конфигурации с сервера (адреса узлов, порты, типы протоколов) и использует их только после локальной проверки подписи и целостности. Содержимое конфигураций не публикуется на этой странице и не содержит вашей личной информации.</p>
        <h3>1.5 Статус согласия и локальные настройки</h3>
        <p>Мы сохраняем локально ваш статус согласия с Политикой конфиденциальности и уведомлением перед подключением, а также настройки, такие как язык. Эти состояния используются только для управления логикой функций и не содержат истории просмотров или содержания переписки.</p>
        <h3>1.6 Категории данных при использовании VPN</h3>
        <table>
          <thead><tr><th>Тип данных</th><th>Обработка</th><th>Срок хранения</th></tr></thead>
          <tbody>
            <tr><td>История просмотров пользователя</td><td>Не записывается</td><td>Неприменимо</td></tr>
            <tr><td>Адреса посещаемых веб-сайтов</td><td>Не записываются</td><td>Неприменимо</td></tr>
            <tr><td>Содержимое DNS-запросов</td><td>Не записывается</td><td>Неприменимо</td></tr>
            <tr><td>Расшифрованное содержимое сетевого трафика</td><td>Не собирается и не хранится</td><td>Неприменимо</td></tr>
            <tr><td>Учётные данные и идентификаторы аккаунта</td><td>Keychain / локальные настройки</td><td>Удаляются при выходе, удалении аккаунта или истечении срока действия</td></tr>
            <tr><td>Статус VPN-подключения</td><td>Записывается локально</td><td>Как указано в настоящей политике</td></tr>
            <tr><td>Время и продолжительность подключения</td><td>Записывается локально</td><td>Как указано в настоящей политике</td></tr>
            <tr><td>Узел, протокол и задержка</td><td>Записывается локально; ограниченная телеметрия загружается с согласия</td><td>Как указано в настоящей политике</td></tr>
            <tr><td>Статистика входящего/исходящего трафика</td><td>Записывается локально; ограниченная статистика загружается с согласия</td><td>Как указано в настоящей политике</td></tr>
            <tr><td>Технические диагностические данные (дедупликация по подсети /24 и пути)</td><td>Обрабатываются для технической дедупликации; могут оставаться связанными с техническими записями запросов</td><td>До 30 дней</td></tr>
            <tr><td>Подробная телеметрия</td><td>Техническая статистика работы</td><td>До 7 дней</td></tr>
            <tr><td>Агрегированная телеметрия</td><td>Агрегированная статистика</td><td>До 90 дней</td></tr>
            <tr><td>Локальные журналы выполнения (в памяти, до 3 000 записей)</td><td>Хранятся только на устройстве, автоматически не загружаются</td><td>Текущая сессия</td></tr>
            <tr><td>Локальные файлы журналов ошибок (режим отладки)</td><td>Хранятся только на устройстве, автоматически не загружаются</td><td>До 7 дней</td></tr>
            <tr><td>Инфраструктурные и операционные журналы облачного провайдера</td><td>Управляются провайдером согласно его условиям и законодательству</td><td>Согласно политике провайдера</td></tr>
          </tbody>
        </table>
        <p>Дедупликация по подсети IP /24 не равнозначна полной анонимизации. Поэтому мы описываем такие данные как «технические диагностические данные с дедупликацией на уровне подсети IP», а не как полностью анонимные.</p>`,

      privacyS2: `<h2>2. VPN-подключение и сетевые данные</h2>
        <p>Наше приложение предоставляет VPN-подключение через зашифрованный сетевой туннель.</p>
        <p>При активном VPN-подключении обрабатываются сетевые пакеты и техническая информация о маршрутизации, необходимая для установки, поддержания и работы подключения.</p>
        <p>Мы не собираем, не записываем и не храним умышленно историю просмотров пользователей, посещаемые веб-сайты, записи DNS-запросов или содержимое сетевого трафика.</p>
        <p>Мы не проверяем и не сохраняем расшифрованную переписку пользователей и не создаём записей их действий в браузере.</p>
        <p>Наши VPN-серверы обрабатывают сетевой трафик исключительно для предоставления запрошенного пользователем VPN-подключения. Мы не используем содержимое VPN-трафика или действия в браузере для рекламы, поведенческого анализа или несвязанного маркетинга.</p>
        <p>С вашего согласия для работы и обслуживания сервиса могут обрабатываться или загружаться следующие ограниченные технические данные:</p>
        <ul>
          <li>Техническая информация запросов, необходимая для связи с нашим бэкендом;</li>
          <li>Информация об ошибках и нестандартных запросах для устранения неполадок;</li>
          <li>Идентификатор узла, протокол, результат подключения, задержка handshake, задержка кругового пути, разрывы и коды ошибок;</li>
          <li>Агрегированная статистика трафика, такая как объём переданных и полученных байтов.</li>
        </ul>
        <p>Отдельно от телеметрии качества соединения, описанной в разделе 1.3, наши серверы могут обрабатывать ограниченную техническую диагностическую информацию, включая сведения о подсети IP-адреса (/24) и пути запроса, для дедупликации запросов, безопасности, устранения неполадок и обслуживания сервиса. Эти диагностические данные отделены от полезной нагрузки телеметрии, описанной в разделе 1.3. Сама полезная нагрузка телеметрии не содержит IP-адресов.</p>
        <p>Эти технические записи не содержат умышленно историю просмотров, адреса посещаемых сайтов или содержимое сетевого трафика пользователей.</p>`,

      privacyS3: `<h2>3. Как мы используем данные</h2>
        <p>Мы используем вышеуказанную информацию только для следующих целей:</p>
        <ul>
          <li>Предоставление гостевого входа, входа по электронной почте, обновления токенов, выхода и удаления аккаунта;</li>
          <li>Предоставление, установка, поддержание и оптимизация VPN-подключения и сетевого соединения;</li>
          <li>Передача вам доступных конфигураций сетевых узлов, а также установка, поддержание и переключение VPN-подключений;</li>
          <li>Измерение сетевой задержки каждого узла для выбора узла и отображения в интерфейсе;</li>
          <li>Локальный расчёт длительности подключения, трафика и событий использования для экрана статистики;</li>
          <li>Отображение списка устройств, обработка обратной связи и проверка версии приложения;</li>
          <li>Устранение неполадок, обеспечение безопасности сервиса и планирование мощностей на основе агрегированной телеметрии;</li>
          <li>Сохранение статуса согласия с Политикой конфиденциальности и уведомлением перед подключением для управления логикой функций.</li>
        </ul>
        <p>Мы не используем вышеуказанную информацию для других целей без вашего согласия.</p>`,

      privacyS4: `<h2>4. Разрешения и возможности устройства</h2>
        <p>Для реализации оптимизации сетевого подключения Приложение запрашивает следующие системные разрешения или возможности:</p>
        <ul>
          <li><strong>Сетевое расширение (Packet Tunnel Provider)</strong>: создаёт VPN-туннель и перенаправляет сетевой трафик согласно настройкам. Туннель удерживается системным процессом NetworkExtension, поэтому выход из приложения не разрывает подключение автоматически.</li>
          <li><strong>Общее хранилище App Group</strong>: обеспечивает обмен настройками и состояниями между приложением и сетевым расширением по пути <code>group.com.xinyao.whalespeed</code>.</li>
          <li><strong>Разрешение на уведомления</strong>: запрашивается, когда нужно сообщить о статусе подключения или неполадках; можно отключить в системных настройках.</li>
          <li><strong>Доступ к локальной сети</strong>: используется для определения состояния сети и доступности узлов.</li>
        </ul>
        <p>Вы можете в любой момент отозвать соответствующие разрешения в настройках iOS, однако после этого соответствующие функции могут стать недоступны.</p>`,

      privacyS5: `<h2>5. Хранение и безопасность данных</h2>
        <ul>
          <li>Идентификаторы устройства, токены доступа, токены обновления и пользовательские ID хранятся в системном Keychain iOS под защитой системных средств контроля доступа; с вашего согласия пароль также может сохраняться в локальном Keychain; на стороне сервера пароли хранятся только в виде безопасного хэша, а не в открытом виде.</li>
          <li>Адреса электронной почты, статус входа, статус согласия с политикой конфиденциальности и языковые настройки хранятся в локальных настройках устройства.</li>
          <li>Кэш конфигураций, записи сеансов подключения, события использования и телеметрия, ожидающая загрузки, хранятся в локальных файлах и базе данных SQLite внутри контейнера App Group.</li>
          <li>VPN-трафик передаётся через зашифрованный туннель. Мы не храним расшифрованную переписку пользователей на VPN-серверах.</li>
          <li>Бизнес-запросы передаются по HTTPS с проверкой системных сертификатов; клиентские конфигурации дополнительно проверяются подписью и целостностью. Мы никогда не принимаем непроверенные конфигурации от сервера.</li>
          <li>Мы не включаем зеркалирование трафика, выгрузку журналов VPN-доступа или сторонние сервисы управления журналами через хостинг-провайдера.</li>
          <li>В журналах сохраняется requestId для устранения неполадок, но никогда не выводятся пароли, токены, идентификаторы устройств, UUID или другие учётные данные.</li>
        </ul>
        <p>Несмотря на эти меры, передача данных через интернет и хранение на устройстве не могут быть гарантированы абсолютно безопасными. Пожалуйста, берегите устройство и избегайте джейлбрейка и установки вредоносного ПО.</p>`,

      privacyS6: `<h2>6. Технические журналы и хранение данных</h2>
        <p>Мы минимизируем сбор и хранение технической информации:</p>
        <ol>
          <li><strong>Технические диагностические записи:</strong> записи нестандартных запросов и ошибок сервиса дедуплицируются по подсети IP (/24) и пути запроса, хранятся до 30 дней и используются исключительно для устранения неполадок и обслуживания сервиса.</li>
          <li><strong>Подробная телеметрия:</strong> хранится до 7 дней для мониторинга производительности и диагностики операционных проблем.</li>
          <li><strong>Агрегированная телеметрия:</strong> хранится до 90 дней для анализа производительности и планирования мощностей инфраструктуры.</li>
          <li><strong>Локальные журналы выполнения:</strong> хранятся в памяти устройства до 3 000 записей, доступны только для просмотра, копирования или очистки на устройстве и автоматически не загружаются.</li>
          <li><strong>Локальные файлы журналов ошибок:</strong> если при отладке для устранения неполадок временно записываются в локальный файл, хранятся не более 7 дней и затем очищаются; при обычном использовании постоянно не сохраняются.</li>
          <li><strong>Телеметрия, ожидающая загрузки:</strong> удаляется после успешной загрузки или получения недействительного ответа (например, при ошибке параметров или неавторизованном запросе). Временные сетевые или серверные сбои сохраняются в локальной базе данных для повторной передачи при следующем доступном сетевом подключении. В настоящее время для ожидающей загрузки телеметрии не установлен максимальный срок хранения; запись может оставаться в базе до наступления одного из указанных условий удаления или иного удаления соответствующих локальных данных приложения.</li>
          <li><strong>Локальные записи подключений и использования:</strong> хранятся в локальной базе данных для статистики. Удаление приложения обычно удаляет эти записи вместе с данными приложения, но идентификаторы и учётные данные в Keychain могут сохраняться.</li>
        </ol>
        <p>Мы не храним умышленно действия VPN-браузинга, адреса посещаемых сайтов или содержимое сетевого трафика пользователей.</p>
        <p>Указанные выше сроки хранения применяются к категориям данных, для которых установлен конкретный срок. Телеметрия, ожидающая загрузки, обрабатывается отдельно в соответствии с описанной выше процедурой повторной отправки и удаления; в настоящее время для неё не установлен максимальный срок хранения. Иное может требоваться применимым законодательством.</p>`,

      privacyS7: `<h2>7. Инфраструктура и облачный хостинг</h2>
        <p>WhaleSpeed использует облачную инфраструктуру для работы сервисов уровня управления и узлов VPN-серверов.</p>
        <p><strong>Инфраструктура уровня управления:</strong></p>
        <p>KVM-облачные серверы RainYun (Guangzhou Runyu Technology Co., Ltd.), расположенные в Лос-Анджелесе, Калифорния, США.</p>
        <p><strong>Инфраструктура VPN-серверов:</strong></p>
        <p>KVM-облачные серверы RainYun (Guangzhou Runyu Technology Co., Ltd.), расположенные в Германии.</p>
        <p>RainYun предоставляет хостинг виртуальных машин и сетевую инфраструктуру как для сервисов уровня управления, так и для VPN-серверных узлов.</p>
        <p>RainYun выступает исключительно как провайдер хостинга инфраструктуры и сетевого подключения. Он не участвует в работе VPN-сервисов WhaleSpeed, аутентификации пользователей или бизнес-логике уровня приложения, а также не управляет учётными записями и учётными данными пользователей.</p>
        <p>Как базовый провайдер инфраструктуры, RainYun может обладать техническими административными возможностями в отношении среды виртуальных машин и базовой сетевой инфраструктуры. Определённые метаданные сетевой передачи, такие как исходные и целевые IP-адреса, временные метки соединений и объём трафика, могут быть технически наблюдаемы на уровне инфраструктуры при обычной сетевой работе.</p>
        <p>VPN-трафик передаётся через зашифрованный туннель между устройством пользователя и VPN-сервером. Мы не уполномочиваем RainYun проверять, собирать или использовать расшифрованную переписку пользователей. Мы не настраивали зеркалирование трафика или выгрузку журналов VPN-трафика третьим лицам.</p>
        <p>Инфраструктурные и платформенные операционные журналы, поддерживаемые хостинг-провайдером, регулируются его собственными условиями обслуживания и применимым законодательством.</p>
        <p>Мы настраиваем собственные системы для минимизации сбора и хранения данных. Мы не храним умышленно историю просмотров пользователей, адреса посещаемых веб-сайтов, историю DNS-запросов или содержимое коммуникаций на наших VPN-серверах.</p>`,

      privacyS8: `<h2>8. Передача данных третьим лицам</h2>
        <p>Мы не продаём пользовательские данные и не передаём их третьим лицам для независимой рекламы, маркетинга, профилирования или иных независимых коммерческих целей. Облачные провайдеры обрабатывают необходимую техническую информацию в соответствии со своими обязанностями по хостингу инфраструктуры. Мы не уполномочиваем нашего инфраструктурного провайдера использовать пользовательскую информацию для независимой рекламы, маркетинга, профилирования или несвязанных коммерческих целей.</p>
        <p>RainYun (Guangzhou Runyu Technology Co., Ltd.) является нашим провайдером облачной инфраструктуры как для сервисов уровня управления, размещённых в Лос-Анджелесе, США, так и для VPN-серверных узлов, размещённых в Германии.</p>
        <p>В объёме, необходимом для эксплуатации, защиты и обслуживания своих хостинговых и сетевых услуг, RainYun может самостоятельно обрабатывать ограниченные метаданные инфраструктуры и операционные метаданные в соответствии со своими собственными условиями обслуживания и применимым законодательством.</p>
        <p>Благодаря своим возможностям управления базовой инфраструктурой RainYun может технически наблюдать ограниченные метаданные сетевой передачи, включая исходные и целевые IP-адреса, временные метки соединений и объём трафика, в рамках обычных операций инфраструктуры.</p>
        <p>Мы не предоставляем RainYun историю просмотров пользователей, адреса посещаемых веб-сайтов, историю DNS-запросов, расшифрованное содержимое коммуникаций или журналы активности VPN для независимого использования.</p>
        <p>Мы не настраиваем зеркалирование трафика и не уполномочиваем выгрузку журналов VPN-трафика третьим лицам. Любые инфраструктурные операционные журналы, самостоятельно поддерживаемые хостинг-провайдером, регулируются его условиями обслуживания и применимым законодательством.</p>
        <p>Данная версия не содержит сторонних рекламных SDK и не включает IDFA, отслеживание рекламы или отслеживание между приложениями. Мы не продаём вашу личную информацию и не передаём её третьим лицам для независимой рекламы, маркетинга или иных независимых коммерческих целей.</p>`,

      privacyS9: `<h2>9. Вход, выход и удаление аккаунта</h2>
        <p>Данная версия предлагает гостевой вход и вход по электронной почте. Запросы на вход содержат идентификатор установки, тип платформы и версию приложения; вход по электронной почте дополнительно содержит указанные вами адрес и пароль. При успешном входе сервер возвращает токен доступа, токен обновления, ID устройства и пользовательский ID.</p>
        <p>Выйти можно в настройках. Выход делает недействительным текущий серверный токен, очищает локальный адрес электронной почты и пароль и устанавливает новое гостевое состояние входа. Выход не означает удаление аккаунта.</p>
        <p>Запросить удаление аккаунта можно через предусмотренную в приложении процедуру или по контактным данным ниже. После проверки личности мы удаляем или обезличиваем персональную информацию и записи, связанные с аккаунтом, за исключением случаев, когда законодательство требует их хранения. После завершения удаления аккаунта связь между исходным адресом электронной почты и удалённым User ID удаляется с наших серверов, а сам аккаунт больше нельзя использовать для входа.</p>
        <p><strong>Удаление аккаунта и сохранение идентификатора</strong></p>
        <p>Когда запрос на удаление аккаунта выполнен:</p>
        <ul>
          <li>Связанный User ID делается недействительным и помечается как удалённый.</li>
          <li>Удаляется связь между идентификатором установки и удалённым User ID.</li>
<li>На наших серверах удаляется связь между исходным адресом электронной почты и удалённым User ID.</li>
          <li>Идентификатор установки может сохраняться отдельно для идентификации на уровне устройства и преемственности сервиса.</li>
          <li>Информация об аккаунте и персональные данные, связанные с удалённым аккаунтом, удаляются или обрабатываются в соответствии с требованиями к хранению, описанными в настоящей Политике.</li>
          <li>Повторная регистрация с тем же адресом электронной почты создаёт новый User ID и не восстанавливает ранее удалённый аккаунт.</li>
        </ul>
        <p>Сохранение идентификатора установки не означает, что удалённый User ID или удалённый аккаунт повторно активированы.</p>`,

      privacyS10: `<h2>10. Уведомления о конфиденциальности и статус согласия</h2>
        <p>Данная версия при первом запуске показывает всплывающее окно Политики конфиденциальности и просит вас прочитать его и выбрать, согласны ли вы. Если вы не согласны, мы не запускаем гостевой вход, проверку версий и загрузку телеметрии, требующие согласия.</p>
        <p>Перед первым VPN-подключением Приложение показывает уведомление о конфиденциальности перед подключением. Если вы не согласны, мы не устанавливаем VPN-подключение.</p>
        <p>Ваш статус согласия хранится только в локальных настройках устройства и не загружается на сервер. Вы можете в любой момент отозвать согласие на необязательную загрузку телеметрии, связавшись с нами по адресу электронной почты ниже. После отзыва Приложение прекращает сбор и загрузку телеметрии, зависящей от вашего согласия. Ранее загруженные записи обрабатываются в соответствии со сроками хранения и процедурами удаления, описанными в настоящей Политике. Телеметрия, уже поставленная в локальную очередь, но ещё не успешно загруженная до отзыва согласия, больше не отправляется.</p>`,

      privacyS11: `<h2>11. Список устройств, обратная связь и проверка версий</h2>
        <p><strong>Список устройств:</strong> чтобы помочь вам просматривать устройства в аккаунте, мы запрашиваем у сервера ID устройства, платформу, модель, версию приложения, статус, время последней активности и признак текущего устройства. Эти записи об устройствах связаны с вашим аккаунтом и используются для отображения и управления устройствами, подключёнными к вашему аккаунту. Они не используются для рекламы или межприложеческого отслеживания. В данной версии нет функции удаления отдельного устройства.</p>
        <p><strong>Обратная связь:</strong> текст на экране обратной связи проверяется и отображается только локально и автоматически не загружается на сервер. Если вы хотите, чтобы мы получили ваш отзыв, используйте контактные данные ниже.</p>
        <p><strong>Проверка версий:</strong> мы обрабатываем версию приложения, номер сборки и тип платформы, чтобы определить необходимость обновления, и можем перенаправить в App Store. Этот процесс не собирает содержимое переписки или действия в браузере.</p>
        <p><strong>Локальные журналы:</strong> локальные журналы хранятся в памяти до 3000 записей и доступны только для просмотра, копирования или очистки на устройстве; автоматическая загрузка не производится.</p>`,

      privacyS12: `<h2>12. Ваши права</h2>
        <p>Вы можете:</p>
        <ul>
          <li>Выйти из текущего аккаунта или запросить удаление аккаунта, как описано в разделе 9;</li>
          <li>Отозвать разрешения, такие как уведомления и доступ к локальной сети, в системных настройках;</li>
          <li>Запросить доступ, исправление или удаление информации о вас, которую мы храним, либо отозвать согласие;</li>
          <li>Запросить удаление технических диагностических записей или телеметрии, если мы можем разумно связать их с вашим устройством или аккаунтом;</li>
          <li>Запросить удаление идентификатора устройства, хранящегося в Keychain iOS;</li>
          <li>Отправить запрос на удаление данных или вопрос по конфиденциальности через контактный канал ниже.</li>
        </ul>
        <p>Мы обработаем ваш запрос в разумный срок после проверки личности.</p>`,

      privacyS13: `<h2>13. Детская конфиденциальность</h2>
        <p>Приложение не предназначено для детей младше 14 лет, и мы не собираем умышленно личную информацию детей. Если мы обнаружим случайный сбор такой информации, мы удалим её как можно скорее. Если опекун обнаружит, что ребёнок предоставил личную информацию, пожалуйста, свяжитесь с нами по указанным ниже данным.</p>`,

      privacyS14: `<h2>14. Обновления политики и контакты</h2>
        <p>Мы можем обновлять настоящую политику из-за изменений функций или требований законодательства. Обновлённая версия будет опубликована в приложении или на этой странице с указанием даты обновления. О существенных изменениях мы сообщим дополнительно надлежащим образом.</p>
        <p>Если у вас есть вопросы, комментарии, жалобы или запросы на удаление данных по настоящей политике, пожалуйста, свяжитесь с нами:</p>
        <div class="contact-box">
          Curvature Engine International Limited<br>
          Эл. почта: <a href="mailto:qlyqguoji.service@gmail.com">qlyqguoji.service@gmail.com</a><br>
          Телефон: <a href="tel:+85257630643">+852 57630643</a><br>
          Юридический адрес: Гонконг
        </div>
        <p style="margin-top:10px">Мы ответим как можно скорее после получения вашего письма.</p>`,

      termsTocList: `<li><a href="#s1">Описание сервиса</a></li>
<li><a href="#s2">Аккаунты и вход</a></li>
<li><a href="#s3">Правила использования</a></li>
<li><a href="#s4">Требования к сети и устройству</a></li>
<li><a href="#s5">Интеллектуальная собственность</a></li>
<li><a href="#s6">Отказ от ответственности</a></li>
<li><a href="#s7">Изменения и прекращение</a></li>
<li><a href="#s8">Разрешение споров и прочее</a></li>
<li><a href="#s9">Контакты</a></li>`,

      termsS1: `<h2>1. Описание сервиса</h2>
<p>1.1 WhaleSpeed (далее «Сервис») — VPN-инструмент оптимизации сетевого подключения, предоставляемый Curvature Engine International Limited, который создаёт защищённый канал через технологию зашифрованных VPN-туннелей, предоставляемую системой, для улучшения качества и стабильности доступа к сети.</p>
<p>1.2 Сервис предоставляет только сетевые каналы и управление подключением. Мы не несём ответственности за сторонний контент, к которому вы получаете доступ через канал, и предоставление Сервиса не делает нас поставщиком или издателем какого-либо стороннего контента.</p>
<p>1.3 Из-за состояния сети, устройства, доступности узлов, а также применимого законодательства и нормативных требований, требований регулятора или ограничений политики Сервиса могут возникать сбои подключения, колебания скорости или перебои в работе Сервиса. Мы не обещаем бесперебойную работу, нулевую задержку или полную пригодность для всех сетевых сред.</p>`,

      termsS2: `<h2>2. Аккаунты и вход</h2>
<p>2.1 Данная версия предлагает гостевой вход, а также регистрацию и вход по электронной почте. Адрес электронной почты и пароль, указанные вами при регистрации или входе, передаются по зашифрованному соединению на наш главный сервер управления для аутентификации и управления аккаунтом. Сервер хранит пароль только в виде безопасного хэша, а не в открытом виде; с вашего согласия пароль также может сохраняться в системном Keychain iOS на вашем устройстве для повторного входа. Мы не продаём ваш адрес электронной почты, пароль или связанные данные аккаунта и не передаём их третьим лицам для независимых коммерческих целей. Для предоставления необходимого хостинга серверов и технических услуг соответствующие провайдеры инфраструктуры могут получать доступ к необходимой технической информации в рамках своих обязанностей, однако мы не уполномочиваем их использовать такую информацию для независимой рекламы, маркетинга, профилирования или иных несвязанных коммерческих целей. При этом провайдер может обрабатывать ограниченные инфраструктурные и операционные метаданные, необходимые для эксплуатации, защиты и обслуживания своих хостинговых и сетевых услуг, в соответствии со своими условиями обслуживания и применимым законодательством.</p>
<p>2.2 При запуске, если вы не выбираете вход по электронной почте, Приложение автоматически регистрирует или восстанавливает гостевой аккаунт на сервере, используя идентификатор установки устройства (installId), и выдаёт токен доступа. Токен доступа, ID устройства и пользовательский ID хранятся в Keychain устройства для идентификации и поддержания работы сервиса. Сам по себе идентификатор установки не раскрывает прямо вашу реальную личность, но может быть связан с вашим гостевым аккаунтом и соответствующими записями сервиса. Удаление приложения не удаляет идентификатор установки в Keychain; однако, если вы ранее уже завершили удаление аккаунта, сервер удалил связь между идентификатором установки и удалённым User ID, и последующие запуски с тем же идентификатором установки не восстановят удалённый аккаунт; для повторного гостевого доступа необходимо будет пройти процедуру гостевого входа в Приложении.</p>
<p>2.3 Выйти можно в настройках; после выхода Приложение возвращается к гостевому входу. Запросить удаление аккаунта можно через функцию удаления аккаунта в Приложении или по контактным данным ниже. Удаление аккаунта отличается от выхода: после удаления аккаунт больше нельзя использовать.</p>
<p>2.4 Вы несёте ответственность за безопасность устройства. Любые убытки, вызванные потерей устройства, джейлбрейком, установкой вредоносного ПО или добровольным раскрытием учётных данных, являются вашей ответственностью.</p>
<p>2.5 Вы подтверждаете, что устройство и сетевая среда, используемые для доступа к Сервису, находятся в вашем законном владении и используются с разрешения. Если вы используете Сервис от имени организации, вы подтверждаете получение разрешения этой организации.</p>`,

      termsS3: `<h2>3. Правила использования</h2>
<p>Вы обязуетесь соблюдать применимое законодательство при использовании Сервиса и не:</p>
<ol>
<li>использовать Сервис для любых незаконных действий, нарушений прав, преследований, мошенничества или распространения вирусов и вредоносного ПО;</li>
<li>получать несанкционированный доступ, сканировать, атаковать или мешать работе любой сети, сервера или устройства другого лица;</li>
<li>нарушать законы, нормативные требования или условия сторонних сервисов вашего региона;</li>
<li>обходить механизмы безопасности Сервиса, подделывать запросы, применять обратный инжиниринг или пытаться получить серверные учётные данные и ключи подписи;</li>
<li>использовать Сервис для автоматического сбора данных, злоупотребления полосой пропускания или действий, мешающих нормальному использованию другими пользователями.</li>
</ol>
<p>При нарушении этих правил мы вправе ограничить или прекратить предоставление Сервиса вам и оставляем за собой право привлечь к соответствующей ответственности.</p>`,

      termsS4: `<h2>4. Требования к сети и устройству</h2>
<p>4.1 Сервис требует разрешения на сетевое расширение (VPN), предоставляемого iOS. При первом подключении система покажет запрос разрешения, который вы можете разрешить или отклонить; при отказе соответствующая функция будет недоступна.</p>
<p>4.2 Сервис работает через системный VPN-канал. Туннель удерживается системным процессом, поэтому подключение может сохраняться после выхода или принудительного завершения приложения. Отключиться можно в приложении или в системных настройках VPN.</p>
<p>4.3 Статус подключения, выбор сервера и статистика использования зависят от локального хранилища и состояния системы. Очистка данных приложения, удаление приложения или смена устройства приводят к потере записей статистики.</p>
<p>4.4 Приложение не использует данные для рекламы, поведенческого профилирования, отслеживания между сервисами или независимых коммерческих целей; категории обрабатываемых данных и порядок хранения описаны в Политике конфиденциальности.</p>`,

      termsS5: `<h2>5. Интеллектуальная собственность</h2>
<p>5.1 Все права на приложение и серверное ПО, дизайн интерфейса, иконки, тексты, конфигурации и связанные технические материалы принадлежат Curvature Engine International Limited или соответствующим правообладателям и защищены законодательством об интеллектуальной собственности.</p>
<p>5.2 Без письменного разрешения вы не можете копировать, изменять, декомпилировать, дизассемблировать, распространять, продавать или использовать их в коммерческих целях.</p>
<p>5.3 Компоненты с открытым исходным кодом, используемые Приложением, регулируются соответствующими лицензиями, вместе с которыми предоставляются соответствующие уведомления.</p>`,

      termsS6: `<h2>6. Отказ от ответственности</h2>
<p>6.1 Сервис предоставляется «как есть». В максимальной степени, разрешённой законом, мы не гарантируем, что Сервис всегда доступен, безопасен, безошибочен или соответствует вашим особым требованиям.</p>
<p>6.2 Мы не несём ответственности за прерывания работы или потерю данных, вызванные обстоятельствами непреодолимой силы, включая стихийные бедствия, сетевые сбои, ограничения операторов, действия органов власти или аппаратные неисправности устройства.</p>
<p>6.3 Сторонние веб-сайты, приложения или сервисы, к которым вы получаете доступ через Сервис, являются ответственностью этих третьих лиц. Мы не несём ответственности за законность, точность или безопасность стороннего контента.</p>
<p>6.4 Вы должны самостоятельно оценивать и использовать законные сетевые сервисы. Ответственность за использование Сервиса способами, нарушающими законодательство или условия третьих лиц, несёте вы.</p>`,

      termsS7: `<h2>7. Изменения и прекращение</h2>
<p>7.1 Мы можем по операционным, техническим или юридическим причинам изменять, приостанавливать или прекращать Сервис целиком или частично и сообщим об этом через уведомления в приложении или на этой странице.</p>
<p>7.2 Вы можете в любой момент прекратить использование Сервиса, отключиться или выйти в настройках. Вы также можете запросить удаление аккаунта через предусмотренную в приложении процедуру или запросить удаление аккаунта и идентификатора установки по контактным данным ниже. Удаление приложения не удаляет автоматически идентификатор установки в Keychain; если вы ранее не удаляли аккаунт, после переустановки вы по-прежнему будете опознаны как тот же гостевой аккаунт, но если вы уже завершили удаление аккаунта, переустановка не восстановит удалённый аккаунт; для повторного гостевого доступа необходимо будет пройти процедуру гостевого входа в Приложении. Если вы хотите полностью удалить идентификатор установки в Keychain, свяжитесь с нами по контактным данным ниже.</p>
<p>7.3 После прекращения Сервиса раздел 5 (Интеллектуальная собственность), раздел 6 (Отказ от ответственности), раздел 8 (Разрешение споров) и другие положения, которые по своей природе должны сохранять силу, остаются действительными.</p>`,

      termsS8: `<h2>8. Разрешение споров и прочее</h2>
<p>8.1 Заключение, исполнение, толкование настоящего Соглашения и разрешение споров регулируются законодательством Гонконгского специального административного района Китайской Народной Республики без учёта коллизионных норм.</p>
<p>8.2 Споры, возникающие из настоящего Соглашения, сначала разрешаются путём дружественных переговоров; при невозможности — передаются в суд компетентной юрисдикции.</p>
<p>8.3 Если какое-либо положение настоящего Соглашения признается недействительным или неисполнимым, остальные положения продолжают действовать.</p>
<p>8.4 Мы можем обновлять настоящее Соглашение по юридическим или деловым причинам. Обновлённая версия публикуется на этой странице с указанием даты. Продолжение использования означает принятие обновлённого Соглашения.</p>`,

      termsS9: `<h2>9. Контакты</h2>
<div class="contact-box">
Curvature Engine International Limited<br>
Эл. почта: <a href="mailto:qlyqguoji.service@gmail.com">qlyqguoji.service@gmail.com</a><br>
Телефон: <a href="tel:+85257630643">+852 57630643</a><br>
Юридический адрес: Гонконг
</div>
<p style="margin-top:10px">Если у вас есть вопросы по настоящему Соглашению, пожалуйста, свяжитесь с нами по указанным выше данным.</p>`
    },
  };

  var aliases = {
    'zh': 'zh-Hant',
    'zh-cn': 'zh-Hant',
    'zh-hans': 'zh-Hant',
    'zh-sg': 'zh-Hant',
    'zh-tw': 'zh-Hant',
    'zh-hk': 'zh-Hant',
    'zh-hant': 'zh-Hant',
    'en': 'en',
    'en-us': 'en',
    'en-gb': 'en',
    'ko': 'ko',
    'ko-kr': 'ko',
    'ru': 'ru',
    'ru-ru': 'ru'
  };

  function normalize(lang) {
    if (!lang) return null;
    var key = String(lang).toLowerCase().replace(/_/g, '-');
    return aliases[key] || null;
  }

  function detect() {
    var fromUrl = null;
    try {
      fromUrl = normalize(new URLSearchParams(global.location.search).get('lang'));
    } catch (e) {}
    if (fromUrl) return fromUrl;

    try {
      var saved = normalize(global.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (e) {}

    return 'zh-Hant';
  }

  function set(lang) {
    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  global.XYH5I18N = {
    STORAGE_KEY: STORAGE_KEY,
    dictionaries: dictionaries,
    normalize: normalize,
    detect: detect,
    set: set
  };
})(window);
