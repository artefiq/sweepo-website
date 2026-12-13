import type { Lang } from "@/i18n";
import { site } from "@/site.config";

export const privacyToc: Record<Lang, [string, string][]> = {
  en: [
    ["who", "Who I am"],
    ["collect", "What I collect"],
    ["device", "Data stored on your iPhone"],
    ["bank", "Your bank"],
    ["ai", "Apple Intelligence tips"],
    ["notifications", "Reminders, widgets and Siri"],
    ["crash", "Crash reports and beta testing"],
    ["website", "This website"],
    ["sharing", "Sharing, selling and tracking"],
    ["children", "Children"],
    ["rights", "Your choices"],
    ["changes", "Changes to this policy"],
    ["contact", "Contact"],
  ],
  id: [
    ["who", "Siapa aku"],
    ["collect", "Apa yang kukumpulkan"],
    ["device", "Data yang disimpan di iPhone-mu"],
    ["bank", "Bankmu"],
    ["ai", "Tips dari Apple Intelligence"],
    ["notifications", "Pengingat, widget, dan Siri"],
    ["crash", "Laporan crash dan uji beta"],
    ["website", "Situs ini"],
    ["sharing", "Berbagi, menjual, dan melacak"],
    ["children", "Anak-anak"],
    ["rights", "Pilihanmu"],
    ["changes", "Perubahan kebijakan ini"],
    ["contact", "Kontak"],
  ],
};

function Mail() {
  return <a href={`mailto:${site.email}`}>{site.email}</a>;
}

export function PrivacyBody({ lang }: { lang: Lang }) {
  return lang === "id" ? <Id /> : <En />;
}

function En() {
  return (
    <>
      <h2 id="who">Who I am</h2>
      <p>
        Sweepo (“the app”) is a budgeting app for iPhone, made and published on the App Store by <strong>{site.publisher}</strong>{" "}
        (“I”, “me”). This policy covers the app and this website. If you have any question about it, email <Mail />.
      </p>

      <h2 id="collect">What I collect</h2>
      <p>
        <strong>Nothing that reaches me.</strong> Sweepo has no accounts, no sign-in, no analytics or advertising SDKs, and no
        server of mine that it talks to. Everything works on your device. The only information I ever receive is what you
        choose to send me, for example by email (see below). On the App Store, Sweepo&apos;s privacy label
        is “Data Not Collected”.
      </p>

      <h2 id="device">Data stored on your iPhone</h2>
      <p>To work, the app keeps the following on your device only:</p>
      <ul>
        <li>your pockets, their balances and when you last updated them;</li>
        <li>your budget: bills, weekly and daily allowances, savings, and which are paid;</li>
        <li>your payday, salary, pay schedule and currency;</li>
        <li>your history (past cycles and balance snapshots) and the moves you marked done;</li>
        <li>your settings, such as language, theme, number style and reminder time.</li>
      </ul>
      <p>
        This data is shared between the app and its Home Screen and Lock Screen widgets through a storage area on your device
        that only Sweepo can read. It may be included in your iPhone&apos;s own backups, which Apple handles under your backup
        settings. I can&apos;t see it. Deleting the app deletes it.
      </p>

      <h2 id="bank">Your bank</h2>
      <p>
        Sweepo never connects to any bank. It doesn&apos;t ask for bank logins, read your transactions, or move money. The
        balances in the app are numbers you type yourself, and suggested moves are only suggestions: you make them yourself in
        your bank&apos;s app. Sweepo isn&apos;t affiliated with any bank.
      </p>

      <h2 id="ai">Apple Intelligence tips</h2>
      <p>
        On iPhones where Apple Intelligence is available and turned on, Sweepo uses Apple&apos;s on-device Foundation Models to
        write a short, playful tip about your cold money. This runs entirely on your iPhone: your numbers are not sent to me or
        to any cloud service by Sweepo. Without Apple Intelligence, the app picks a hand-written tip instead.
      </p>

      <h2 id="notifications">Reminders, widgets and Siri</h2>
      <p>
        If you allow notifications, Sweepo schedules a weekly reminder on your iPhone, on the day and time you choose. These are
        local notifications: no push server is involved. Widgets show your cold money from the on-device storage described above.
        The Siri and Shortcuts actions (“Update balances”, “Cold money”) are handled by iOS on your device. You can turn any of
        these off in your iPhone&apos;s Settings.
      </p>

      <h2 id="crash">Crash reports and beta testing</h2>
      <p>
        If you turn on <em>Share with App Developers</em> in your iPhone&apos;s Settings (Privacy &amp; Security → Analytics &amp;
        Improvements), Apple may send me crash reports and basic diagnostics about Sweepo. They don&apos;t include your name,
        your pockets or your balances, and I use them only to fix bugs. You can turn this off at any time.
      </p>
      <p>
        Before launch, Sweepo was tested through Apple&apos;s TestFlight. For people who took part, Apple may have shared the
        email or name they were invited with, crash reports, basic device information, and any feedback or screenshots they
        chose to send. I used this only to fix bugs and improve the app.
      </p>

      <h2 id="website">This website</h2>
      <p>
        This website has no cookies, analytics, ads or trackers. The theme you pick is remembered in your own browser only. The
        site is hosted on Vercel, which, like any web host, processes basic request data (such as your IP address and browser) to
        deliver the pages and keep them secure. I don&apos;t use that data to identify or track you.
      </p>

      <h2 id="sharing">Sharing, selling and tracking</h2>
      <p>
        I don&apos;t sell, rent or share your data, and Sweepo doesn&apos;t track you across apps or websites. There&apos;s nothing to
        share, because your data never leaves your phone.
      </p>

      <h2 id="children">Children</h2>
      <p>
        Sweepo is a general budgeting app and isn&apos;t aimed at children. Because it collects nothing, it collects nothing
        from children either.
      </p>

      <h2 id="rights">Your choices</h2>
      <p>
        Your data is in your hands: you can edit or delete anything in the app, use Start over in Settings, or delete the app to
        remove everything. If you emailed me and want that correspondence deleted, just ask.
      </p>

      <h2 id="changes">Changes to this policy</h2>
      <p>
        If this policy changes, the new version will be posted on this page with a new effective date. If a change ever meant
        data leaving your phone, the app would ask you first.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions or requests about privacy: <Mail />.
      </p>
    </>
  );
}

function Id() {
  return (
    <>
      <h2 id="who">Siapa aku</h2>
      <p>
        Sweepo (“aplikasi”) adalah aplikasi anggaran untuk iPhone, dibuat dan diterbitkan di App Store oleh{" "}
        <strong>{site.publisher}</strong> (“aku”). Kebijakan ini berlaku untuk aplikasi dan situs ini. Kalau ada pertanyaan,
        kirim email ke <Mail />.
      </p>

      <h2 id="collect">Apa yang kukumpulkan</h2>
      <p>
        <strong>Tidak ada yang sampai ke aku.</strong> Sweepo tidak punya akun, tidak ada login, tidak memakai SDK analitik atau
        iklan, dan tidak terhubung ke server milikku. Semuanya berjalan di perangkatmu. Satu-satunya informasi yang kuterima
        adalah yang kamu kirim sendiri, misalnya lewat email (lihat di bawah). Di App Store, label
        privasi Sweepo adalah “Data Tidak Dikumpulkan”.
      </p>

      <h2 id="device">Data yang disimpan di iPhone-mu</h2>
      <p>Supaya bisa bekerja, aplikasi menyimpan hal berikut hanya di perangkatmu:</p>
      <ul>
        <li>kantong-kantongmu, saldonya, dan kapan terakhir diperbarui;</li>
        <li>anggaranmu: tagihan, jatah mingguan dan harian, tabungan, serta mana yang sudah dibayar;</li>
        <li>tanggal gajian, gaji, jadwal gajian, dan mata uangmu;</li>
        <li>riwayatmu (siklus sebelumnya dan catatan saldo) serta pindahan yang kamu tandai beres;</li>
        <li>pengaturanmu, seperti bahasa, tema, format angka, dan jam pengingat.</li>
      </ul>
      <p>
        Data ini dipakai bersama oleh aplikasi dan widget Layar Utama serta Layar Kunci melalui ruang penyimpanan di perangkatmu
        yang hanya bisa dibaca Sweepo. Data ini mungkin ikut tercadang dalam cadangan iPhone-mu sendiri, yang dikelola Apple
        sesuai pengaturan cadanganmu. Aku tidak bisa melihatnya. Menghapus aplikasi akan menghapus data ini.
      </p>

      <h2 id="bank">Bankmu</h2>
      <p>
        Sweepo tidak pernah terhubung ke bank mana pun. Sweepo tidak meminta login bank, tidak membaca transaksimu, dan tidak
        memindahkan uang. Saldo di aplikasi adalah angka yang kamu ketik sendiri, dan saran pindahan hanyalah saran: kamu sendiri
        yang melakukannya di aplikasi bankmu. Sweepo tidak berafiliasi dengan bank mana pun.
      </p>

      <h2 id="ai">Tips dari Apple Intelligence</h2>
      <p>
        Di iPhone yang mendukung dan mengaktifkan Apple Intelligence, Sweepo memakai Foundation Models dari Apple yang berjalan
        di perangkat untuk menulis tips singkat dan iseng tentang uang dinginmu. Prosesnya sepenuhnya di iPhone-mu: Sweepo tidak
        mengirim angkamu ke aku atau ke layanan cloud mana pun. Tanpa Apple Intelligence, aplikasi memilih tips yang sudah
        ditulis sebelumnya.
      </p>

      <h2 id="notifications">Pengingat, widget, dan Siri</h2>
      <p>
        Kalau kamu mengizinkan notifikasi, Sweepo menjadwalkan pengingat mingguan di iPhone-mu, pada hari dan jam pilihanmu. Ini
        notifikasi lokal: tidak ada server push yang terlibat. Widget menampilkan uang dinginmu dari penyimpanan di perangkat yang
        dijelaskan di atas. Tindakan Siri dan Pintasan (“Perbarui saldo”, “Uang dingin”) ditangani iOS di perangkatmu. Semua ini
        bisa kamu matikan di Pengaturan iPhone.
      </p>

      <h2 id="crash">Laporan crash dan uji beta</h2>
      <p>
        Kalau kamu menyalakan <em>Bagikan dengan Pengembang App</em> di Pengaturan iPhone (Privasi &amp; Keamanan → Analitik
        &amp; Peningkatan), Apple mungkin mengirimkan laporan crash dan diagnostik dasar tentang Sweepo kepadaku. Isinya tidak
        mencakup namamu, kantongmu, atau saldomu, dan aku memakainya hanya untuk memperbaiki bug. Kamu bisa mematikannya kapan saja.
      </p>
      <p>
        Sebelum rilis, Sweepo diuji lewat TestFlight dari Apple. Untuk yang ikut, Apple mungkin membagikan email atau nama yang
        dipakai untuk undangan, laporan crash, informasi dasar perangkat, serta masukan atau tangkapan layar yang mereka pilih
        untuk dikirim. Aku memakainya hanya untuk memperbaiki bug dan meningkatkan aplikasi.
      </p>

      <h2 id="website">Situs ini</h2>
      <p>
        Situs ini tidak memakai cookie, analitik, iklan, atau pelacak. Tema yang kamu pilih hanya diingat di browsermu sendiri.
        Situs ini di-hosting di Vercel, yang seperti layanan hosting lainnya memproses data permintaan dasar (seperti alamat IP
        dan browsermu) untuk menampilkan halaman dan menjaga keamanannya. Aku tidak memakai data itu untuk mengenali atau
        melacakmu.
      </p>

      <h2 id="sharing">Berbagi, menjual, dan melacak</h2>
      <p>
        Aku tidak menjual, menyewakan, atau membagikan datamu, dan Sweepo tidak melacakmu di aplikasi atau situs lain. Memang
        tidak ada yang bisa dibagikan, karena datamu tidak pernah keluar dari HP-mu.
      </p>

      <h2 id="children">Anak-anak</h2>
      <p>
        Sweepo adalah aplikasi anggaran umum dan tidak ditujukan untuk anak-anak. Karena tidak mengumpulkan apa pun, Sweepo juga
        tidak mengumpulkan data dari anak-anak.
      </p>

      <h2 id="rights">Pilihanmu</h2>
      <p>
        Datamu ada di tanganmu: kamu bisa mengubah atau menghapus apa pun di aplikasi, memakai Mulai dari awal di Pengaturan, atau
        menghapus aplikasi untuk menghapus semuanya. Kalau kamu pernah mengirim email dan ingin percakapan itu dihapus, tinggal
        minta.
      </p>

      <h2 id="changes">Perubahan kebijakan ini</h2>
      <p>
        Kalau kebijakan ini berubah, versi barunya akan dipasang di halaman ini dengan tanggal berlaku yang baru. Kalau suatu
        perubahan berarti ada data yang keluar dari HP-mu, aplikasi akan minta izinmu dulu.
      </p>

      <h2 id="contact">Kontak</h2>
      <p>
        Pertanyaan atau permintaan soal privasi: <Mail />.
      </p>
    </>
  );
}
