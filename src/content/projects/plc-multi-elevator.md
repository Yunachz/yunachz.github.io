---
slug: plc-multi-elevator
title: Three-Floor Elevator Simulation
categoryIds:
  - control-systems
  - plc
copy:
  id:
    summary: >-
      Simulasi satu lift yang melayani tiga lantai, dengan logika LAD untuk
      Siemens S7-1200 di S7-PLCSIM dan model lift di Factory I/O.
    paragraphs:
      - >-
        Program LAD di TIA Portal V21 mengendalikan satu lift yang melayani
        tiga lantai. CPU Siemens S7-1200 diemulasikan di S7-PLCSIM, sedangkan
        tombol, sensor posisi, penggerak, dan aktuator pintu dimodelkan di
        Factory I/O.
      - >-
        Logika mencakup enable START/STOP, penyimpanan permintaan lantai,
        pemeriksaan arah berlawanan, dan jeda aktuasi pintu. Urutan pelayanan
        untuk permintaan yang datang bersamaan masih perlu diuji lewat
        simulasi.
    imageAlt: >-
      Tangkapan layar Factory I/O yang menampilkan model simulasi satu lift
      dengan tiga lantai.
  en:
    summary: >-
      A single three-floor elevator simulation using LAD logic on Siemens
      S7-1200, S7-PLCSIM, and Factory I/O.
    paragraphs:
      - >-
        A LAD program in TIA Portal V21 controls one elevator serving three
        floors. The Siemens S7-1200 CPU is emulated through S7-PLCSIM; buttons,
        position sensors, drive, and door actuators are modeled in Factory I/O.
      - >-
        The logic includes START/STOP enable, stored floor requests,
        opposite-direction checks, and a door-actuation delay. Service order for
        simultaneous requests still requires simulation testing.
    imageAlt: >-
      Factory I/O screenshot showing the simulated model of one elevator serving
      three floors.
media:
  src: /assets/projects/plc-multi-elevator.webp
  width: 1920
  height: 1080
  kind: photo
draft: false
featured: true
order: 5
tags:
  - Siemens S7-1200
  - TIA Portal V21
  - S7-PLCSIM
  - Factory I/O
  - LAD
repositoryUrl: 'https://github.com/Yunachz/PLC-Multi-Elevator'
sourceCommit: 0bc602bd8689a18a162a1a8357c03212c278f5fe
sourceLinks:
  - labelKey: readme
    url: >-
      https://github.com/Yunachz/PLC-Multi-Elevator/blob/0bc602bd8689a18a162a1a8357c03212c278f5fe/README.md
  - labelKey: simulation
    url: >-
      https://github.com/Yunachz/PLC-Multi-Elevator/blob/0bc602bd8689a18a162a1a8357c03212c278f5fe/docs/factory-io-elevator.jpg
  - labelKey: plc-scene
    url: >-
      https://github.com/Yunachz/PLC-Multi-Elevator/blob/0bc602bd8689a18a162a1a8357c03212c278f5fe/factory-io/Elevator%20Project.factoryio
  - labelKey: tia-project
    url: >-
      https://github.com/Yunachz/PLC-Multi-Elevator/blob/0bc602bd8689a18a162a1a8357c03212c278f5fe/tia-portal/FactoryIO_Template_S7-1200_V20_V21.zip
---
