<h1 align="center">Z Drop</h1>
<p align="center"><img src="docs/banner.png" width="820" alt="Z Drop: drop files between your phone and your PC. AirDrop and Android sharing for Windows, built by Z Cloud Digitech."></p>
<p align="center"><a href="https://zdrop.zclouddigitech.in/">Website</a> · <a href="../../releases">Download</a> · <a href="docs/COMPATIBILITY.md">Wi-Fi card list</a> · <a href="CHANGELOG.md">Changelog</a></p>

> **Z Drop is a modified version of [nekodrop](https://github.com/zheznanohana/nekodrop)** by [@zheznanohana](https://github.com/zheznanohana) and its [contributors](docs/CREDITS.md), who built the sharing engine and the Wi-Fi drivers. What Z Drop changes is listed in [FORK-NOTICE.md](FORK-NOTICE.md).

Send files between a Windows PC and iPhone, iPad, Mac or Android phones. It is free and open source.

| Works with | Devices | Status |
|---|---|---|
| AirDrop | iPhone, iPad, Mac | Needs a supported Wi-Fi card |
| Quick Share | Pixel, Samsung and other Android phones | Experimental |
| Xiaomi Share | Xiaomi, Redmi | Experimental |
| OPPO Share | OPPO, OnePlus, realme | Experimental |
| Huawei Share | Huawei, HarmonyOS | Experimental |
| LocalSend | Any device running LocalSend | Experimental |

## Install

You need Windows 10 (2004 or later) or Windows 11, 64-bit, and administrator rights.

1. Check your Wi-Fi card in the [compatibility list](docs/COMPATIBILITY.md). Without a supported card, setup installs local network sharing only.
2. Download `zdrop-<version>-setup.exe` from [Releases](../../releases) and run it.

The installer is not code-signed yet, so Windows may show an unknown publisher warning. Z Drop and nekodrop share the same service and driver, so only one of them can be installed at a time.

See the [user guide](docs/USAGE.md) and [support](docs/SUPPORT.md). These guides come from nekodrop and still use its name.

## Supported Wi-Fi cards

| Tier | Criteria |
|---|---|
| <img src="docs/badges/tier-diamond.png" alt="Diamond" height="24"> | Concurrent Wi-Fi + stable two-way AirDrop with measured throughput **≥ 20 MB/s in both directions** (with benchmark records) |
| <img src="docs/badges/tier-platinum.png" alt="Platinum" height="24"> | Concurrent Wi-Fi + stable two-way AirDrop and clean Wi-Fi hand-back to Windows |
| <img src="docs/badges/tier-gold.png" alt="Gold" height="24"> | Stable two-way AirDrop in On-demand mode and clean Wi-Fi hand-back to Windows |
| <img src="docs/badges/tier-silver.png" alt="Silver" height="24"> | Two-way AirDrop verified on real hardware, but with notable known caveats or single-machine initial testing only |
| <img src="docs/badges/tier-bronze.png" alt="Bronze" height="24"> | Built-in driver compiles, or firmware / DMA bring-up verified, but end-to-end AirDrop with Apple devices is not yet tested |
| <img src="docs/badges/tier-unsupported.png" alt="Unsupported" height="24"> | No upstream firmware or open user-mode driver path |

<!-- cards:begin -->
| Vendor | Backend | Cards | Modes | Tier |
|---|---|---|---|---|
| **Intel** | `iwxradio` | AX201 · Qu/QuZ<br><sub>8086:02F0 8086:06F0 8086:34F0 8086:3DF0 8086:4DF0 8086:43F0 8086:A0F0</sub> | Concurrent / On demand | <img src="docs/badges/tier-diamond.png" alt="Diamond" height="24"><br><sub>Common CNVi, not SoF/HR2.</sub> |
| **Intel** | `iwxradio` | AX200<br><sub>8086:2723</sub> | Concurrent / On demand | <img src="docs/badges/tier-diamond.png" alt="Diamond" height="24"><br><sub>Both concurrent race averages exceed 20 MB/s. TX / RX: 37.82 / 38.99 MB/s [#1](https://github.com/zheznanohana/nekodrop/issues/1) [#4](https://github.com/zheznanohana/nekodrop/issues/4)</sub> |
| **Intel** | `iwxradio` | AX210<br><sub>8086:2725</sub> | Concurrent / On demand | <img src="docs/badges/tier-platinum.png" alt="Platinum" height="24"><br><sub>The leaderboard groups AX210, AX211 and AX411. [#14](https://github.com/zheznanohana/nekodrop/issues/14) [#18](https://github.com/zheznanohana/nekodrop/issues/18)</sub> |
| **Intel** | `iwxradio` | AX211 · So<br><sub>8086:7AF0 8086:7A70 8086:51F0 8086:51F1 8086:54F0 8086:7F70</sub> | Concurrent / On demand | <img src="docs/badges/tier-diamond.png" alt="Diamond" height="24"><br><sub>Standard GF radio. Check subsystem and RF. [#9](https://github.com/zheznanohana/nekodrop/issues/9) [#133](https://github.com/zheznanohana/nekodrop/issues/133)</sub> |
| **Intel** | `iwxradio` | AX411 / Killer AX1690 · So<br><sub>8086:7AF0 8086:7A70 8086:51F0 8086:51F1 8086:54F0 8086:7F70</sub> | Concurrent / On demand | <img src="docs/badges/tier-platinum.png" alt="Platinum" height="24"><br><sub>GF4 radio. Family scores are not model scores. [#7](https://github.com/zheznanohana/nekodrop/issues/7)</sub> |
| **Intel** | `iwxradio` | AX203 / AX211 · Arrow Lake<br><sub>8086:7740</sub> | Concurrent / On demand | <img src="docs/badges/tier-platinum.png" alt="Platinum" height="24"><br><sub>HR / GF; see BE201 for FM boards. [#30](https://github.com/zheznanohana/nekodrop/issues/30)</sub> |
| **Intel** | `iwxradio` | AC 9560 / 9462 · Qu/QuZ<br><sub>8086:02F0 8086:06F0 8086:34F0 8086:3DF0 8086:4DF0 8086:43F0 8086:A0F0</sub> | Concurrent / On demand | <img src="docs/badges/tier-platinum.png" alt="Platinum" height="24"><br><sub>Supported CNVi platforms only, excluding A370 and 9DF0.</sub> |
| **Intel** | `iwxradio` | AX201 · SoF/HR2<br><sub>8086:7AF0 8086:7A70 · 00748086</sub> | Concurrent / On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>00748086 only. Width limits on 44 / 149; no race RX. TX / RX: 54.86 / — MB/s</sub> |
| **Intel** | `iwxradio` | AX211 · Ma<br><sub>8086:7E40</sub> | Concurrent / On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Retest cross-channel speeds. #551 and #552 pending. [#246](https://github.com/zheznanohana/nekodrop/issues/246) [#549](https://github.com/zheznanohana/nekodrop/issues/549) [#551](https://github.com/zheznanohana/nekodrop/issues/551) [#552](https://github.com/zheznanohana/nekodrop/issues/552)</sub> |
| **Intel** | `iwxradio` | AX211 · Bz / GF<br><sub>8086:A840 · 00908086 00948086 00988086 009C8086</sub> | Concurrent / On demand | <img src="docs/badges/tier-bronze.png" alt="Bronze" height="24"><br><sub>Built in. Needs two-way evidence for this variant. [#383](https://github.com/zheznanohana/nekodrop/issues/383)</sub> |
| **Intel** | `iwxradio` | AX211 · Panther Lake GF<br><sub>8086:E440 · 00948086</sub> | Concurrent / On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>GF subsystem; two-way test on one PC. [#428](https://github.com/zheznanohana/nekodrop/issues/428)</sub> |
| **Intel** | `iwxradio` | BE200<br><sub>8086:272B</sub> | Concurrent / On demand 🧪 | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Experimental concurrent mode; retest cross-channel startup and recovery. [#438](https://github.com/zheznanohana/nekodrop/issues/438) [#439](https://github.com/zheznanohana/nekodrop/issues/439) [#528](https://github.com/zheznanohana/nekodrop/issues/528) [#617](https://github.com/zheznanohana/nekodrop/issues/617)</sub> |
| **Intel** | `iwxradio` | BE201 · FM<br><sub>8086:A840 8086:7740</sub> | Concurrent / On demand 🧪 | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Exclude AX211 on A840. On 7740: 00E0 / 00E4 / 00E8 / 00EC (8086) only. [#540](https://github.com/zheznanohana/nekodrop/issues/540) [#656](https://github.com/zheznanohana/nekodrop/issues/656)</sub> |
| **Intel** | `iwxradio` | BE211 · Panther Lake WH<br><sub>8086:E440</sub> | Concurrent / On demand 🧪 | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Excludes 00948086. Retest long concurrent sessions. TX / RX: 14.85 / 6.02 MB/s [#477](https://github.com/zheznanohana/nekodrop/issues/477) [#558](https://github.com/zheznanohana/nekodrop/issues/558) [#572](https://github.com/zheznanohana/nekodrop/issues/572)</sub> |
| **MediaTek** | `mtkradio` | MT7922 / AMD RZ616<br><sub>14C3:7922 14C3:0616 0B48:7922</sub> | Concurrent / On demand (5 GHz) | <img src="docs/badges/tier-diamond.png" alt="Diamond" height="24"><br><sub>Some systems report hand-back issues. Keep the OEM driver available. [#387](https://github.com/zheznanohana/nekodrop/issues/387) [#529](https://github.com/zheznanohana/nekodrop/issues/529) [#620](https://github.com/zheznanohana/nekodrop/issues/620)</sub> |
| **MediaTek** | `mtradio` | MT7925 / AMD RZ717<br><sub>14C3:7925 14C3:0717</sub> | Concurrent / On demand (5 GHz) | <img src="docs/badges/tier-diamond.png" alt="Diamond" height="24"><br><sub>MT7925 race values; tier based on prior tests, #547 pending. TX / RX: 40.25 / 14.85 MB/s [#547](https://github.com/zheznanohana/nekodrop/issues/547)</sub> |
| **MediaTek** | `mtradio` | MT7902<br><sub>14C3:7902</sub> | Concurrent / On demand (5 GHz) | <img src="docs/badges/tier-platinum.png" alt="Platinum" height="24"><br><sub>Concurrent mode requires 5 GHz. [#34](https://github.com/zheznanohana/nekodrop/issues/34) [#47](https://github.com/zheznanohana/nekodrop/issues/47)</sub> |
| **MediaTek** | `mtkradio` | MT7920<br><sub>14C3:7920</sub> | Concurrent / On demand (5 GHz) | <img src="docs/badges/tier-platinum.png" alt="Platinum" height="24"><br><sub>Two Acer Nitro two-way tests; 5 GHz concurrency and driver hand-back verified. [#490](https://github.com/zheznanohana/nekodrop/issues/490) [#505](https://github.com/zheznanohana/nekodrop/issues/505)</sub> |
| **MediaTek** | `mtkradio` | MT7921<br><sub>14C3:7961 · SUBSYS_46801A3B&REV_00</sub> | Concurrent / On demand (5 GHz) | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Only this board and revision. Two-way AirDrop on channel 149 with Wi-Fi on 161. Resume and sustained load still need testing. [#537](https://github.com/zheznanohana/nekodrop/issues/537) [#644](https://github.com/zheznanohana/nekodrop/issues/644)</sub> |
| **MediaTek** | `mtkradio` | MT7921 / AMD RZ608<br><sub>14C3:7961 14C3:0608</sub> | On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Other MT7921 boards and RZ608. 7961: 41 TX / 49 RX MB/s in #643. [#623](https://github.com/zheznanohana/nekodrop/issues/623) [#643](https://github.com/zheznanohana/nekodrop/issues/643) [#644](https://github.com/zheznanohana/nekodrop/issues/644)</sub> |
| **MediaTek** | `mtradio` | MT7927 / AMD RZ738<br><sub>14C3:7927 14C3:6639 14C3:0738</sub> | On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Experimental, one two-way setup.</sub> |
| **Realtek** | `devourer` | RTL8852CE<br><sub>10EC:C852</sub> | On demand | <img src="docs/badges/tier-gold.png" alt="Gold" height="24"><br><sub>Two-way on-demand tests.</sub> |
| **Realtek** | `rtw89radio` | RTL8922AE<br><sub>10EC:8922</sub> | On demand | <img src="docs/badges/tier-gold.png" alt="Gold" height="24"><br><sub>22–33 MB/s. Does not include 892B. [#256](https://github.com/zheznanohana/nekodrop/issues/256)</sub> |
| **Realtek** | `rtw89radio` | RTL8922AE-VS<br><sub>10EC:892B</sub> | On demand | <img src="docs/badges/tier-bronze.png" alt="Bronze" height="24"><br><sub>Separate ID. Needs two-way and restore tests. [#533](https://github.com/zheznanohana/nekodrop/issues/533) [#534](https://github.com/zheznanohana/nekodrop/issues/534)</sub> |
| **Realtek** | `devourer` | RTL8852BE<br><sub>10EC:B852</sub> | On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>B852: 32–40 MB/s both ways on one device; confirm B85B separately.</sub> |
| **Realtek** | `devourer` | RTL8852BE · B85B<br><sub>10EC:B85B</sub> | On demand | <img src="docs/badges/tier-bronze.png" alt="Bronze" height="24"><br><sub>Built-in ID. Retest this variant separately.</sub> |
| **Realtek** | `devourer` | RTL8822CE<br><sub>10EC:C822</sub> | On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>One two-way setup. More samples needed.</sub> |
| **Realtek** | `devourer` | RTL8821CE<br><sub>10EC:C821</sub> | On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Two-way Mac transfer confirmed on 3.5.0 Stable. [#565](https://github.com/zheznanohana/nekodrop/issues/565)</sub> |
| **Realtek** | `devourer` | RTL8832CU / RTL8852CU · USB<br><sub>2357:0150</sub> | On demand · USB | <img src="docs/badges/tier-gold.png" alt="Gold" height="24"><br><sub>TP-Link, 200 MB both ways. [#531](https://github.com/zheznanohana/nekodrop/issues/531)</sub> |
| **Realtek** | `devourer` | MSI GUAXE54 · RTL8852CU · USB<br><sub>0DB0:991D</sub> | On demand · USB | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Experimental, on demand only. Two-way AirDrop on channel 6 with a patched 3.8.2 build. Discovery on 149 varied. A later trial confirmed reception and automatic hand-back. [#840](https://github.com/zheznanohana/nekodrop/issues/840)</sub> |
| **Realtek** | `devourer` | RTL8821CU · USB<br><sub>0BDA:C820 · MI_02</sub> | On demand · USB | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>MI_02 only. Disable onboard MI_00 Bluetooth and use an external BLE adapter with peripheral support. [#525](https://github.com/zheznanohana/nekodrop/issues/525) [#599](https://github.com/zheznanohana/nekodrop/issues/599)</sub> |
| **Realtek** | `devourer` | RTL8851BU · USB<br><sub>0BDA:B851 · MI_02</sub> | On demand · USB | <img src="docs/badges/tier-gold.png" alt="Gold" height="24"><br><sub>On demand only. Two-way 1 GB AirDrop measured (PC→iPhone 4.6 MiB/s, iPhone→PC 7.5 MiB/s) and built-in Bluetooth keeps working. On the v3.7.2 release, 3/3 idle hand-backs rejoined the previous Wi-Fi in 16.2–22.2 s; not auto-rejoining when Windows was not on Wi‑Fi is by design. Host-side tuning has no further gain. The old ~5 min wait was a test netsh query issued during hand-back; the service finished in ~2 s, and the probe is fixed. Normal use is unaffected. See RTL8851BU.md. [#775](https://github.com/zheznanohana/nekodrop/issues/775) [#779](https://github.com/zheznanohana/nekodrop/issues/779)</sub> |
| **Realtek** | `devourer` | RTL8811CU · USB<br><sub>0BDA:C811</sub> | On demand · USB | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Wi-Fi only. Photos tested both ways; retest large files. [#614](https://github.com/zheznanohana/nekodrop/issues/614)</sub> |
| **UGREEN** | `aicradio` | AIC8800DC · USB<br><sub>A69C:88DE</sub> | On demand · USB | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Experimental (Stage 3), 2.4 GHz ch 6 / 20 MHz 1SS only; one-PC two-way AirDrop with an iPhone (~0.1–0.2 MB/s) and automatic aicusbwifi hand-back verified. Large-file tuning and sleep/wake pending.</sub> |
| **Intel** | `iwmradio` | AC 9560 · Jefferson Peak<br><sub>8086:A370</sub> | Concurrent / On demand 🧪 | <img src="docs/badges/tier-platinum.png" alt="Platinum" height="24"><br><sub>A370 only. On v3.7.3 at router channel 149, concurrent mode moved the same 1.28 GB file both ways (iPad→PC 34.8 MiB/s, PC→iPad 21.8 MiB/s) with Wi‑Fi connected throughout (12–13 ms ping); switching back restored Wi‑Fi in ~21 s with working Internet (90 s idle on-demand hand-back rejoined in ~15 s). v3.8.1 Preview adds cross-channel operation, tested both ways with a 628 MB file on Wi-Fi channel 40 and AirDrop channel 44. [#653](https://github.com/zheznanohana/nekodrop/issues/653) [#659](https://github.com/zheznanohana/nekodrop/issues/659) [#799](https://github.com/zheznanohana/nekodrop/issues/799) [#809](https://github.com/zheznanohana/nekodrop/issues/809) [#815](https://github.com/zheznanohana/nekodrop/issues/815)</sub> |
| **Intel** | `iwmradio` | AC 9260 · Thunder Peak<br><sub>8086:2526</sub> | On demand | <img src="docs/badges/tier-bronze.png" alt="Bronze" height="24"><br><sub>Experimental on-demand, shares the 9560 (A370) backend with the official 9260 firmware. [#777](https://github.com/zheznanohana/nekodrop/issues/777)</sub> |
| **Intel** | `iwmradio` | AC 8265 · 8000 family<br><sub>8086:24FD</sub> | On demand 🧪 | <img src="docs/badges/tier-bronze.png" alt="Bronze" height="24"><br><sub>8000-family API 36 backend and firmware are wired; startup, two-way transfer, and hand-back remain unverified on 8265 hardware.</sub> |
| **Qualcomm** | `qcaradio` | WCN7850 · FastConnect 7800<br><sub>17CB:1107 · E0F7105B</sub> | On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>Automatic takeover restricted to verified E0F7105B (BDF: bus=pci,vendor=17cb,device=1107,subsystem-vendor=105b,subsystem-device=e0f7,qmi-chip-id=2,qmi-board-id=255); one-PC two-way (23.1 MiB/s RX / 30.8 MiB/s TX) and qcwlan restore. [#670](https://github.com/zheznanohana/nekodrop/issues/670)</sub> |
| **Qualcomm** | `qcaradio` | WCN7850 · FastConnect 7800<br><sub>17CB:1107 · 80001EAC</sub> | On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>One-PC test: small files both ways with an iPhone (channel 44) and qcwlan restore. Large files and long sessions are untested. [#743](https://github.com/zheznanohana/nekodrop/issues/743)</sub> |
| **Qualcomm** | `qcaradio` | WCN7850 · FastConnect 7800<br><sub>17CB:1107 · E0E617AA</sub> | On demand | <img src="docs/badges/tier-silver.png" alt="Silver" height="24"><br><sub>One-PC test (Lenovo ThinkPad T14s Gen 6 / NCM825): two-way AirDrop with an iPhone on channel 149 (7.13 MB RX ~5.5 MiB/s, 5.0 MiB TX 11.0 MiB/s) and qcwlan restore. Large files, channel 44, and sleep/resume are untested.</sub> |

**[Adapter status & evidence ↗](https://nekodrop.studiozhe.com/cards/?lang=en)** · All supported cards / In progress / Not supported · 2026-12-26

TX / RX are top per-direction concurrent AirDrop race averages, not peaks. A dash means no result. Grouped models are not split. [Race](https://nekodrop.studiozhe.com/race/) · [Card Lab](docs/CARD-LAB.md)
<!-- cards:end -->

## Privacy

There is no Z Drop account and no Z Drop server. Transfers go directly between your devices. [Every connection the app can make](docs/PRIVACY.md) is listed.

## Contribute

Bug reports, card tests and code are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md), and report security problems as described in [SECURITY.md](SECURITY.md).

The website is in [`site/`](site/), and GitHub Actions publishes it to GitHub Pages.

## License

[GPL-2.0](LICENSE), with a [GPUI linking exception](docs/GPUI.md#gplv2-linking-exception) for the desktop client. [Third-party licenses](docs/CREDITS.md#license) are unchanged. There is no warranty.

Z Drop is not affiliated with or endorsed by Apple, Google, Microsoft, Huawei, Xiaomi, OPPO, or any other device or chipset vendor. Product names belong to their owners.
