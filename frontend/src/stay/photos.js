// Photo ids from each lodge's public Google Maps listing. For private pitching only: placeholders, not official photos.
// Full URL = https://lh3.googleusercontent.com/<id>=w<width>-h<height>-k-no (see ph() in lodges.js)
export const PH = {
  precious: [
    'gps-cs-s/ANWiy9Rkoz_tjb5azRs7C8soYvfdEnLZDNo_7J1kML2B2PVOdJ-M4_dsiYXtrof3fEcdKEQzK6OcOsbaHXzoEHNRxe6dgo5fC-W0fGaFVytIZ7MujLUHVkr0rrpDAZivB2LW_rmx0W0', // 0 cottages
    'gps-cs-s/ANWiy9TVqmcheX0DsLac_nGrYRt-MbwRPxg5Q0rw4QslA1KllukdNca3KbMdeCcOoupKX3WcMepqi8UjWG3yknwySKIY_FBcRCs8LQxNt7jjL8JOKLkOxis1QFTn84Yp3qgB8aVbTg05', // 1 garden
    'gps-cs-s/ANWiy9Qx0WQ98_Lfy46JdSZEMDAdUF32vM9mDuJsHzdZoQ-d_J6huEsn01-rARdbepXeSvBJirVSJ0M584LNDB7SjbfUbY4Yb_pJB-RfIcTCkufZlWyqznX6rZcK_ZqMHn5gqAadXDxupnkw7is', // 2 path
    'gps-proxy/ALd4DhFKTZ2NuMPBokpgBzhb7ifNFmL_AHm3mwFYnYlzzpfGdTARULPzShjbpLHHfP8UY7hKvXmEc9ihavjWKwslI4XQHT9BmqjRITPZ0B1RGm-E-S3K0gyvJ9nfMqHtVGJrqbZqEuON1vxzHa8gQGJo-Rs8aTm1VAdNXaODYD-USAFowuTNTPt7n1lh', // 3 thatched
    'gps-cs-s/ANWiy9Qq702Kurz2gmLrIIKPr3DdAofyAwt__rrPPkCu9laG2RicD_9frzJWmsLpW0bZfnG78ySBHpYZbUQvZ1KKLo2XmsDp3XsG3LoQnXSIuGVgmc48xgqvxUu07UznsyWhzEoQkp-4Wg', // 4 two-storey
    'gps-cs-s/ANWiy9RGl3j5kVG_iygJsYUHkQiykPdn4CWL3rUdVEZXVR5MAJd5NM-d6kumgeest0-NpNts-C_7aaRR-eJNWRT0e5fnH9nlWIQS5kVRohlXbzGTQedYsjwGzGopFHosxRdXmCSgtwvCuw', // 5 bed
    'gps-proxy/ALd4DhE75PaEBep48FJmMlU3BZVUoauXU3rMK21-V15mANaREhjygTOCA6WPyLnqbyd_ZvrD1wayzw3gbdDZb2HHPqqqavMBvujk1Im69165CAiCnsGWV4XAJyr5qcVln6o_l5Jxh7YhIE-OJmXzGtRO1G2Q2aWlxfoA2PbtyD-cXfzIheFCBsQ9mbo', // 6 bed
    'gps-cs-s/ANWiy9TRsrmcPoHZK9gG59gXK71GEtgRZYO4dsBudRxQnqPvZnawtz-OLdVFQViRvfA9qZKAnb3c5xspxju91yOEM2i8-r5LfbwzwBwNffkVi7GQdCIXSstxg_wo2CyZFjcARrMdvU1C', // 7 bed
    'gps-proxy/ALd4DhHAiy_yJcacZJuMNHnwe9_VVRQ3K0AnLuZXXFHHdp8-VVmdsdRZ8HcC2cKwtXJwiWwN2h0JnMJ9LJif8CtY8qkQb9bIJeY7RnMNebAu5dcyAupqirMLwjNq4BbKwTVgLdzqjACYgsM9YWjTUF9Tt6mgszWGvTN2tqxTD7FtsKhNj5yaop03jIWS', // 8 room
    'gps-cs-s/ANWiy9QCtGN4dBJYqqnUJ37I9aRvxsyq0Ih4gM8TyuxzQkRZ8New9Nb1511hEwDa3J-gWZChW6mqdSsJ7YFckhebjs7cB1HWz2ZqLazPFf7QS8UzpsAwe01pM2eQ8NgbmyukR0fDOhW8iUgEicz0', // 9 food
    'gps-cs-s/ANWiy9ReAggag2gUbU0za1w7eQDdHjGvegLDMpLpzB1Qk1PUSXzuNCdU3xkZQgUR9NjNuYMWC4C7wY04xuh3qiDDxYKWVcf7Kj1NT_bQKa65VEf5CvSR_cFuggONFUzTTIvhT0BCp87M', // 10 food
    'gps-cs-s/ANWiy9Sny4R_oPRH9xIjqU3gUVND547HsVqj0FC2iOxTB3wBRqaiWP0hmDaSOop6Q1iBQ3QC-EA2fHyN9JagdSkFxO3cWXZZLmX139oiCGrXB8mVRCer_jBPmWjII68r7qM-cIsdUaBkiK1-uJj5', // 11 lounge
    'gps-cs-s/ANWiy9TUoEgIevgLVTdz0kCFZpVyDWb5M1Bcb3LBIBioHk37mOvWrDvWYxGXnhvoYVlNTgUVOdPNqshBbZP8YZrD__xoqZv0e8-w7LVuIsf2-NUeFttQoHNVOkhD3rfh5ktVNIgGEER5', // 12 sofa
    'gps-proxy/ALd4DhFxeEKSxIoVisKpjxtLAKwgNE6zmDe2je3v35_IUATfGn9NvQc7A88LyvWrIDeHuNKkikPl8ZnG9RjuhzfHpwkpRRLcbA8krvSOlv7qQ7C-EHGVlQk0qflBlHh202Thmymnr2TEhdL0DDD-dXki7Ebc2UNe42USAbVEJaZ0glr0Dwd07_FdAp4', // 13 dining
  ],
  cottage: [
    'gps-cs-s/ANWiy9S8d2kZU0VbUrsfkmeEHczcG8OgYFekpAf4eyBAM7wjO7yZnQKZMNRFALe0bRTgAKik_-j3Oo3zvzCYwDMOfuy_s1hkOmm6FEB-vBPPR0qjCiDXIaPdiRLZYXjKH1kFYN2_Sblf', // 0 cottage
    'gps-cs-s/ANWiy9QjptoWD3_tDkP6Ae9gI4enRNie3-EBh1lEMaR0mME-rnJIwKcPz4sRkjxpV9zXGtpP7hiuEMK7p6D7o84xeCY6MkWERd94o6pB8Qx26BF89dQlWJAi35aiAWm4JKctARZv6U-T', // 1 exterior
    'gps-cs-s/ANWiy9Q3CwK-allJIezng68YpKNKkbArlEBeL6xeElYOzNrXooTYQoPBi0-OCU7ZaY_1RHavqH-WD-uwbfTumLa6gC1XtFenVqSStEAajIzsog9ecMRKyKJYbbc7gUJoMhusRWVy9OteMQ', // 2 courtyard
    'gps-cs-s/ANWiy9TFZvvhN61wFw8sJTW_GodGH5KodIbHFv26DmJSnwaXVn6q0A6aBxC5pRaC5iGh6ElCD2TUQLjzYAi9FZ690WSCDlP6oGkwA6LRerBaU3H5pZtCt0FHFQFYmVzsReyr3Qgyuk2dBQ', // 3 garden
    'gps-cs-s/ANWiy9T7xbTtOpMDbWYPIyuyQOqKWmtuo-awzFQYSMh7YYqLlz2kcUKErNOnT8XqTTUtvVdrqd8xcziZuZnEdHYm9ALYxgwoIwNuUHc_H0CpM0jtBY0PC2LBUaWR1066YwJsfL0oT9FTTg', // 4 garden lawn
    'gps-cs-s/ANWiy9TzbZmhm-XxucCRlseLmUsK1MChysnko7XKaJsh8jHCL8tJXQvTLfrHH6Wdd8fUgj1SBKSLhUiba2J3K-4To8SuvYix00FFF6Ra9u14plAL6ahCzcJhQ-1Y8M14Q5D6ZjM8GWTq', // 5 balcony view
    'gps-cs-s/ANWiy9QjCYeHDYoZKiY5g4WpHb4vzc-6_FbZOabgMUDDJ3ZS8vD2KACb6ps8v-nUIgUzO-6Pjx2iBCYivEoC_JRwSGRKrb_U2YOerxk5kIj5MV2lS5_V-TMPy8M3dsrRv0CHHnYYE1opdw', // 6 entrance
    'gps-cs-s/ANWiy9Rfg1C5HCYCXhBxzPKh7GqYsv9JJzJpOTZDvgNXXxys6Y5fv99hKE0cOITWzTBljhIC2Xp2_798voNdZ25fPNd-fCsoHlMCR_jUH_HhCHecumQ4owk2ozTfXCGKVmnwI4BIUPY_SP0B17E_', // 7 room
    'gps-cs-s/ANWiy9Sctm8hdbkGj_F6ZZGTdmGiGNz23Q37A5Vo6C3TAthfIlfslnz5ohRm2g7fBm_42jtkABoHmMYSMfHAqgFPVa1RGCCrfD9VcemLjpn2KuZoZsSJLHAAQBDT-TBSqL3XseXFCS5-', // 8 room
    'gps-cs-s/ANWiy9SYu9H5MVHiDrsZP4KivYrOSVvpqqrmVYBklP5N47M1Si3ES5-xR7SBSKOCD_w_cp-nXs4Rxr7oM5V8r-EDyYbgxsCf1VigL_0-fXnj29KJZcbDH-3bXjHgCL1ukMejpXzXxDazaA', // 9 room
    'gps-cs-s/ANWiy9ToJ8Qj2NnunLUyu2nC2QQL-XaaTFFgl5cYwyoSqO1L_7brkVC8klGUp3OarSAxvHJgesQoF7Hm55IH6bCpdfkWgxeykYmqevB26Js1nrz8o_gXZ44Mre9xFO_fAt3nXLJHezXNThzhqzYB', // 10 breakfast
  ],
  breeze: [
    'gps-cs-s/ANWiy9SE3hm9L9zgJiPfvFneEOU5bXFhtVxtMiCc60Wyn0Q8O5CuRRbjNtNTJs8uTNWKMJjha5bhO0lT4hB3mVPAkezru5N6cRnikzGEpgm950piPzeycXoHOIilAFpAh0Dnw3_Mly_F', // 0 building
    'grass-cs/AABkmLe1DxetaHZ6xwOrTLYglDYQ6nAPxPSXTO5OlCmgWO_wPTIMvnerCl6z2c2KFM09rSB2ZPLQwjSsZqore8TaHBfNqTqQFriNKWsQFO93MZdNI2o7O1vyAcsorPmEgSC5zhH_Yrtf', // 1 building 2
    'gps-cs-s/ANWiy9RVRtdTBPSGIwwq9a4S07a0quQaoW9xNlXI9Edzcmj_WmlGWy947fx8tfrzyyv4W25FrUIm49tOcuKfPEc00eAoS4Uo_dM2XwKxdxUoRoadxfF8YDnl9YlLkR_CU7oJVhNPFJm2nA', // 2 lake view
    'gps-cs-s/ANWiy9SmuaN_aT8m1TScxO9jaI8xRnvSEPR31FY2att2y-GUy3INATGpnOpoMuvZkZizAhKZVzfKQBMItTX1FbsQCiV7aH1So2Y2EvghBMGbc3yc1yTfFqpPUZAopsaGcYeQQme8BgSj', // 3 sunset
    'gps-cs-s/ANWiy9QgEs4JLX_SufR1f_J_c_Eu0n_D-8nblFiWvqUTRDfQBxO0YAKJ1euQ6Q_YBTE5r1R4V6cqrn5G0TaG8bhkKrmDW8bLQyp4kHrDWTcci-lCIyTDm-atIhoRihoaNzssB8V5y9vP0g', // 4 bedroom
    'gps-cs-s/ANWiy9SFYp9UZmPzcQZUWOA7Dro-ejmjm4acGsylEHrglTF7ajwUhtsMZ07FSyH9_Hb72v9ZKwSmV4J3k3JnLGW7NHgHOnL_TNVrp0nrPMwwdn5tBqoFQYDJHPXqy81AZdInp1qyy2Ja', // 5 balcony
    'gps-proxy/ALd4DhEaeHnWjxoLcCuMF1plVUYuPAkD4e8-80wP8-pEvs0JwZZ_9c1h19-1k0h1IjPwLA2G64vlQrhazDWDxxuWkiu2jPVeGktq-rC30kD2cbLLNIRDC-hvXVbx6EtMq0uOtjmdXhQaDzR1zclXPwMX7GaK2lOEHc9tnQyF2dVZ_2kTzmAHT2vZe7Fdow', // 6 lawn
    'gps-proxy/ALd4DhErqb9hosdmMbk4xTmVRQixQa-8V4sW1gc5vA71p4qK56BG_2zltIANCpe0lcvoI0r45Yh2pP9iunZna3WB8xt2dqKjTrODc9ks2F0Tp_j6DEn0xhPgHyjG_nO_2s6xHEd18WCBVU01OXDfcldjTXz6pnFqnO6wdgraYHu9_YO_j20F3yXDfGxc', // 7 kitchen
    'gps-proxy/ALd4DhFbZcV8Mv4ubZB5N9wSFYuzQylieXz05jjF-As67hWtMUPkli4ACX3IuFcWPvKR0hvlPDEfbC-8hzcKJhwVrWH3ynu2Ko4m671ee6QAL-dsDRtwS3-ZzXXzuZueYnClEWQrknpP1rdeifPZUJK0s0c436V-63DG0NdUq0nEKAZpKcHRmuqDgzC6', // 8 living
    'gps-proxy/ALd4DhG3urSpssG7T8cWJ2JJSHUiiWc6Tfv_9rsQVZw4bruRkiV5Ky1fS8AU3vxzZAtCyow9gZ1j9HClivWOWGkGaOIEtCnWoqltytUCMID7I5h2eEB6nQCotCPZJ-9ZeFyi3BHy6PYwlswti6VwxYzmfi_n0JkrkDbyHCMrkawiEOB8p_KVPyeUxyil', // 9 living 2
  ],
  paramount: [
    'gps-proxy/ALd4DhEV1Io0t_NGV8hqCgfhPx0GyAGiJUEYCzl2Jkrcu3m3htObC29ENrThpFOqyuvnqkhQtl-AU5A2CNXAljCNdyLtsQWIGXsR6nk6rrIbdOQjgGqgpuy0wXxKIKeSgmg9TmYD5sRblDc1IB2RUIneK4Mois9_hwnohg_z5NEhebQB_7tCFOxMYzBlig', // 0 exterior
    'gps-proxy/ALd4DhH8ckRWc2ToPU7oRcHTahZsimDjLQgmSJaSCVnnIV90EHQcnifnR0BHYbDzqYBHOMgFwZOsovCbs39ympPuqMSWvwlHXSjic2r_igX7cqL2Ci_1Ogz1cexruS2pmIm3kcwZ2nH1h9T1Ulle17tHIzT_JpMkewd2jfkJsQxx8qNKtGSkZ7scZIaZ', // 1 twin room
    'gps-proxy/ALd4DhG-h_hcUqvXLWYeA0wOg7c4GDxJuCn3n92VILNwgXM8ZhAsPWoOUEyoUhN0mhlmn0YMrJMCVzod-oPxl2mvXq_fsDkzPPt9movTmzAISiuuxr1qcrdDzUOGaPOYLZYqz47KzccER1sUs8df2Ha-a4Hs6R5JW8M0FhgtKRZnqKoYc-ryDNpgWDWB', // 2 double room
    'gps-proxy/ALd4DhEaXpEBYGcDNN8HkjGK3eebR1gkgGrzhOzquCWiP2X3uKX-JMnK8YmXYb6yo_gsONU4_vBgGwb0Wmo4XzGYJyxDbfhtkeYfH7F0K7QIzkoQRfnpMQl-8mHTJTWC33jsg5XFi990na5_DvMa_4kzWdTfaXmeFKll-dlcCvONCACiV1L7Fuf53Smv', // 3 double room 2
    'gps-proxy/ALd4DhGcd9e8V2oR1GOaFVF5x-YseliPy0VD5RI-gxOZXrI9R6hn7o8_Fxo2sLZgl3jYK2xZs5q30MestFQKgnyoGR_vJ1M6ZOD4wVstfaCsdVXVgGrmLgEUnEZGNqq90c02nktd8RfPocl6g1pxViA9HOpLBRYdajYhXiUcZCqd-V3gf8MyR5PSmk2i', // 4 corridor
    'gps-proxy/ALd4DhEoZ96Bb0NIT6J4rjh2RHwLXVusHvh2R7ZqxTLDBZ2X2qE0DPRLqkZyhFytNx7MWDFtIChvozE7h08c0aaFDn5ZDQFzMQszJgrjKaLIKTe95QU1-BB0SrQi3ZNrG_8zsULv9VzRpetWhwvseZS6R31uSTH5e2tICFJlUE5dMOct12_sYx5G5fZ6', // 5 corridor 2
    'gps-proxy/ALd4DhGyNTbGYUj0ZUyuAtdLwuAoA3Mblm5oa-1dDz753IRHd6_v6CEXWVMFogePjFiKujwC8vdkikhlP5uP7R9hPye4vfVj-t9ulZmU6ksrH5lMNklBhtxJTFhJxYlydgst9JiXuIVbFnLdiAd2Da8FYi5GDBqHHEIBknHaollZPxewOaIFqsE0_M3XVg', // 6 bathroom
  ],
  aerovisita: [
    'gps-cs-s/ANWiy9QSPeqqMcgIal1456diRw2Wz9JnQzWcj2FnNS5W6gqieWg6WugRXk7fRd4NXkoCtjgRXp3X9_hxVh3oPtTMYWeN5tqAybqZFkygVz44Xg89Cv7ChM5aMRh-tEIOvFmzv7-tSkBRUwZSr8Q', // 0 building
    'gps-cs-s/ANWiy9SOIMAV3YTnQ65F6N5vkljP0ZxsZRNK4rduNKGGm8mJ3Q96McJhVsUDC4Y5HCfWDbnPUH0F9pX3H1AYvvHX3QYm0vxf_arEGQczRALL-WbVLZTdru6T_or2fYmt4clnuoEVRCCUUGf4gBWF', // 1 terrace
    'gps-cs-s/ANWiy9RJfsiPJR95XaAswoGaGWHXxTVlnN_vgxigJ_X4_7NnhVDB9xG1oipvjtbk9JaulCiFT9PdCG9ujk5j_fLpP-Z7y_BOmJXrGQNJFuNIQBCgIlnqjO5Gm4nd1ZqVhkyfn5uAnMIVXWj_aiE', // 2 lake view
    'gps-cs-s/ANWiy9RiJCc0wSK5Ls54-qr4J12WLg9ExP7B-VnNFSG8FNHqnA5_z9QbHfIvVM8DVekmYYMpndu3SaBGUgmEO23Pwt5DFlw4KzwHua6ybcGmMEFkVAGXNKn2Qwh7RGLfjwZpnPmrW03301j7W90H', // 3 lake view 2
    'gps-cs-s/ANWiy9Ti0i_WFPHorfV9nKC-P9H_u97_4sIW9j4xKE7Fiz2ej_sg95GlAr_Vsfd3aFHmTPQfi3pQ_HrENJqbQMyudUb077hnusIgGNBhEyREpLS3v1J7UiRwsozXup3mlbQ6sXCzA93d-K-dnmM', // 4 garden
    'gps-cs-s/ANWiy9QNQrpyao_nuSw_ssKaKP4Ql8dy5uw58CQ0iBqzi2HE8ckL7BOC35QMWQzmr_mkv9qtVm_TRAnTuUcrDxHuP_5trm3DWY1SR3ZyVfquNSBu2tNiMXJorycIV7H5HQzDz5Spsw0HK8c5Qlou', // 5 bed
    'gps-cs-s/ANWiy9S7aLPxCTNThCu_YB-kOV2Fd3Pf2ijKxH5YM1zPqCudeR50rcpeUMiSZWaq1Oo37G1jrZwCraK9Cg7tNoi7pz464lVvS7YcK3emD7JcLf0zkdn3-LibpUHsUcS4h_GKHHRwZy_yD4JGwSRq', // 6 room
    'gps-cs-s/ANWiy9S0v0Q3Qvlt9e1ONA1YVBxpb2WxJL0nCB5-5ovH_WJwjbkjgb2Irm93CMachlxgp_8Zl4d20FKWxvXvu2dnKyUKS9fBce_HnF5IYvZMJkAi62I4IIhEAHPuYHeWIWj6r0d9GlmTWgTOjio', // 7 room 2
    'gps-cs-s/ANWiy9QHOD4oV7_FzA-snEwqH0NmsNRMExQc-EpDfWAEW5d4ZEiOiiGlhMNoVVfIC2v4Io7ihU9hxe3f2BU6cJAmim1FZBOHhjKT9zYgQvzSJgc6MEejkhuaHQJ6ZZELrsbzeHGeV1pY8nPUJXMA', // 8 room tv
  ],
  engo: [
    'gps-cs-s/ANWiy9QlQV06vZVGFR8vIRuVSA6UQuDs6FRg5_w6LhlpQwJM7tnq6mgR96XRbNczMA0J1wKgZbkCaPwWyp1VTWeQD-vc9wBUEiW-dMKIMyxpEXvKqNfhUSYF1oSVqXRD8Y1wv2GLK83OGD-uwIk', // 0 front at dusk
    'gps-cs-s/ANWiy9S8R0Xg_X0hcqJhFkuojb6QJ0vSEiYIYWsWwRqF6I5dnuvbVQ6tsqKyOXAKtY6YwRJgcdBdbOFcCe6Ir0EBqcrvHx4wziAOl0J3dL42yfuAWHAdlhqhrPZJvcxMp1aRkhMujtOsUiQ1qixy', // 1 house garden
    'gps-cs-s/ANWiy9RIKPKUs4mHqmUOvWMfuQVT_bmLOEDyNq0NLmzZjVSUZTfwfpUKRicaTKYF6B_y-QYl3EicazqcQoRbJ2hWZH9sW_W2O3z-jxMmay8OvK-ZqsTWST0CeMiVSktjSFDTIt8_9ksgCdibT-0i', // 2 house side
    'gps-proxy/ALd4DhHwrXyQ6-3HVCDAzNX4OtIJaEsgDIK4lzq-5_Yv5BWQ1JCi5-cddIN78CF2kdsZVFSDoRXz5tEw6h0Pc5hrSiEx63bv1cF3LU9K9XUf9xUnpX_2FHd39_Rs0tkAWOfarIJgVapm7txwZKGbkYEsvdyW730p8cSARIOZ4SQ2KQy2WtzRfByRbSQ', // 3 lodge by night
    'gps-proxy/ALd4DhHER-KC36KvKyWeW6WgYtnp-uvaXqZpkzB0lUZ9ZhQ4SX1C8LK1GbwcvGInoI7jBiYdFoxR4NTExE2EMVxMDHHRyWdtmemxYJyhqAeA-GsVbUgfN26iml4C1ki-Zgqy333yD_PpyPqfuG0uwtnVysjkDqsdUbQ4StlPAVNCSeYd87MfPt1EAo5G', // 4 courtyard
    'gps-proxy/ALd4DhEUEjFOI8jieeLEdwXgRxIvEB2Pexp5sjaDrHntSFUOZU0yYwHM30Sy_4FkSvOp8H0l3wI06bYCAJ3c2fe6yha0qwzYduDle-7Bopne7hG8j4nboIN1c-LWWGNfjugwkY6Jxxy58ahtazl2AsBp0CmAktaOlyWlFEpNzUQCOlXM3R5c7JnDnwAV', // 5 room
    'gps-proxy/ALd4DhHbtU0yD-cFdsP-u-JsPwPHAjKymnXsEVHHOekhO7KfbJ8FYj-HFNid4Y7Huc09XWbnzQUZurk6yxB6zXfxLot4RWToPYMLuYaNnAwihdRQWpS-7ChnKkC8AjAifEfwDvgnp9-ICBsZKSdC95BvZqZlkT739lf9jW_NBUP5NgHICgwbeUqyBe84jg', // 6 mural lounge
    'gps-proxy/ALd4DhG4vpshX8HRoX_H-GOAJyDzgbv93xqOo2xWfWJC0dExcLan_JstDhjO7F8ZWHTrhCpzwQdDiVhV9NQaEJWWpFgYsjVKYAF3mpF6sO6PBrbV9dmOB714Qmm7ukCTwn_Ev72db8NGCik3h8Efgaw8vl_w5tvgqU08q8sQ4BarGiz4l3gXdmkv7K78', // 7 fire pit
    'gps-proxy/ALd4DhGltnUwMMYkZPqU4pheG7gDrkRWYJno83O9dgOoDJzvEf_tkwuZ6BfBkssrV6Z3Ikg2ly7W-GjKtPfgQC2FzD3zPNDW97_Aib3g5gbM9TCw_gbqNedQL0gENReOPUB2lHBLQF-M7pHtHpsYHIdYzXiEnes1LQ2xbbyuO9bWlIHQp_AMIYOeejSW', // 8 fire pit 2
  ],
  fireice: [
    'gps-cs-s/ANWiy9Tfvr9wzXnMdjb49RPifYNDzEyAc-MbZ3xb39FlVqVXB2dOBVik0VsrjDbRIPrSAQu8WEma0hqneraWwxHMa8vCOoQxJu1DmRVQ-Zd5u8MH6kjL5Lpcp_v8hq1NTuTNLqeMZpCd1Q', // 0 front
    'gps-proxy/ALd4DhFV6A5Z0qu5Aon81gdLeYPQ74w-E3ji4oAfVne7UIJ7cJH0O0f0qvZpaEPpKJXcffKAHm-AEzPunbh4n-uJzigM8pAc_epBXwbJJ_bWgeiiSOJQ6TQNnQvlPOdfXN4iJqLyaxonH6w3cbwRJsSPSN_34cHEgOhm3h0LnfVz19B78QjT12oBMyXh', // 1 front 2
    'gps-cs-s/ANWiy9SQH2GwUIIyQXoCD6h5Ga6YSjefnDJwsgDMOrur_vtmMByny0zWVPzfpUtIpMDMvo0cE3_EmR_0kj3CJUqxjWnUHKZ0CKQu5CmKVl32xSCvarcSPk0VcABM6tbOJXeWeMHThioQBQ', // 2 balconies
    'gps-cs-s/ANWiy9TqONYtNLe6GHK5FI0H6-F2wUU1sx6k6dSlWW7obMiOtcMqBSD_qAA1yimhsWCfZ2t-2B-lMdMVDRpuhyM7LFD7XGNTNxh-vnEnanEvIUXxLupSS6Iy10jHvzGguxfCewW_oIk', // 3 room
    'gps-cs-s/ANWiy9RiV7K2fsCmadBNG-wrBMKzr57R0l4sUkbvENcp0LB-FOoGJB1nB2ryHpMf_W6PVegN4rPmlwydRgyAkT9lSyKh8i_x0VJrASnIUltGa-nvwx_-CmhJcT9rEbt8fFWw3i4-RKBniQ', // 4 room 2
    'gps-cs-s/ANWiy9RHEbGXvhmZZYZSmGR-9g1FKEWjLiYZdF86ZCqVlzoxxL1FpG3NbuvI5veV6CnIr6gUXn6mwfyHttlzkBzKsY1gTUvKL3cChCVAdy4VJVfaFLudoFsANSuYFvclED-l6GdtEiMf', // 5 room 3
    'gps-cs-s/ANWiy9TfkXKOmuLC42gOnMi7pw4OFErNNp6AXWUTO09Qs2C3gxVpJffjbPrYYK9FucdTjhgmJjXFqYyP7WxHNfY1AteP71rm2FRvhHxBR5Y2DT7cnPVx3LaDx1OdumKz_q_0bZ6Le4A3', // 6 headboard
    'gps-cs-s/ANWiy9TFAo2Lx_LNW7n2MMgqKj1V8E68vl8UrQeHlyuYUO_XZN5DdzgKokugLyD9jMFYHEGEl2RMu5dRtX1hhNVp9PmkVNVQeGwgY5Q3uhi5Gv-uHbJ8--NYUy9pgZL4dqF3RucwidmX', // 7 garden
    'gps-cs-s/ANWiy9Sd3mv14caaO4gfjzxQPjY4Mx895cM9ReyotPBG4clHQ_3jRqNWKWlw9JUVVa2d_wvU4k6w2lqV8F-NpcGLSpChfVoTnsuGcQnOpCdmdiQjVMB8wq0gznwa2_e1zXiWjTuTsm8', // 8 umbrella
    'gps-cs-s/ANWiy9QGi5-i2VqbyKuSOBWdauQyHR5Ra7kzkVoVfLn4FNuft9yUWUnqCD8V8oBU8STEusAJV03ymSam0QKUcjIzQpibNpbvbE6ASBU8m0jYlCcMbyBxofw0j7rr4trR2j7MI_O9c8R4', // 9 sitting area
    'gps-cs-s/ANWiy9TUTEPCESBvWz5CdA1dx2E2kZMhB-7oSDeOjh_YbKhyLzzRmxp-D40FdPTWj8kWyiX32bXXFiFYdY5m5KvbXDDqkxQV2d9-7pkT0nlJIjeNOtJugHXjuLTCLm0OldzEburhBk0D', // 10 suite
  ],
  grandlake: [
    'gps-cs-s/ANWiy9Q4z02UAPoCboh4KRxvOQGDlhbVr5X_QGfVXJN6Yn8lmQ3BcNT4Q-uZhTRaejY10A-nQ9RDOBHNSOXt55WvqoicWbNtuRf63sG-ARGnJXnijd2CAu73lXaTrqFSfBMfgOXYcliOXcLpS9F2', // 0 lakeside rooms
    'gps-cs-s/ANWiy9QMOcCAjtX3ODkbQM8T713eyGd8lHOEskceGf9B7iLrJ4ljmeKAn0fYiXjC03jzqGiTndz_NxzKS-I6DOkwYQl8RdqiOKQ9xc6dACBcr1J_fBETrJf-tx8YxqqOwCMnIzBk8TDHB42Y2lyz', // 1 sunset palms
    'gps-cs-s/ANWiy9Tpz7QmVYqnHwjuIrYfkwi4FV87RDtGtaxjAIQ1tKRqH44HFFz8RS4dMj6dRnhOvzmxFahZP93XZG-lDJeMVS4AMyPI1rRi6QI8OMZ9Q77oiOkJeWjDfHc73aE0LT3VehV67OWbcm2x07s', // 2 lake palms
    'gps-proxy/ALd4DhEvEuVOPpDJCqU8oVT_ifBDMfBxFVFGTD6-pI3R-xpguLIHLEmrJFGftq-Sp7wYf3F3u5kcFF2EKh2smWyouRawOfEswiMgHMYQhlhU4ka1u2WnRk2o7QqFFypHh9wuX3XRkBSXWmvG9FCzNfIVUnwJoediU6JhVbgOYxvqH_kwTH_yWHOyXWzxew', // 3 terrace
    'gps-proxy/ALd4DhGInVUNqDQp-B0sszqDloUlwhA5o2x6SxJ6KWIQQmn14SW3hjx_BGGk4I9L5gAQ-GJ_7Eb9KqD0MnZBHVn5LhOY46l-0WycARJ8FxDR9zrIBUT2ETbrF9lIoN7X0HnloDCJTFVwGc3b3w8BKnqY397fTrBzFIjEtwr1ELaVb07lMvRcn4cw-TU', // 4 flower garden
    'gps-proxy/ALd4DhHKeyGY4xQpttuB7UgwEnag8T08o9dN6pvCwjH_ACslHZJKepH0C0B_ORh4DDl0GaCTCrHlnC3uNwsr2vYl4DKvsfSaUHjQ4sdKgPDEAoGRqyv6VJzjeRTgF0bV48JPlnswQH8_yaAdOu1dWEt1ALy3cHlazed5m9pl4m5lloJAw0mjcE6bUiI', // 5 bedroom lake door
    'gps-proxy/ALd4DhHfxGUcbPi1IQ8pTyhHZKpBiMqK-0LT_eFfvfalEwFTnU_DEa8HLRd07nl6zEH9VgTO8Ga9fIJLCvuPz0FD0t0fDxhvZ879RT6XfTZqfa8zigbshyVG6eI5NRZfvmSVddMziQCg3tGOPtP6agdqmJrKVAbSanVoH6KWCMw51YsP9YHN7_ELd50jjw', // 6 room tv
    'gps-proxy/ALd4DhHWfcPU-bIAnVp8c0kC9dSMF6De_bAwV0jk2yud8k7JRSDpkb7a9LQD_JM2qLr6UVeEY9l2nyMCxE0EoM7SMPjnSLBy5D64k7BfHA0EhdWfDgjZOWR4yq_LehXLtubGnhlBlAUgNSWbHSZ9QdMX6mCmi_UwUrCNm51rzgJjhkIWHymGpny5tvmMtQ', // 7 dining room
    'gps-proxy/ALd4DhH_dxfygbG_I-kWdQTpb1ZKSo9RHcNwjBNQ9TiXIMWvHXVkEUGcjiRSI-2GUOlnM_YsoQqSmVAI5tQ7qqh75AlbJHU6q5hgDnmcLhF5WdidXrzTvptWrX7kjipBhHHKrjp5gVESJDPe4Ie0wf_gUa6WDmzSyQtYkRoY-kZIO4gHLyyglzWZOCVO', // 8 balcony
    'gps-proxy/ALd4DhHgoD1Dfa_V_6dTnfmPljycr4egKSqIbm78EOpLxG7OaU_Oorhdgxa0gPXXOs3KB0cXqEiCEEzJ9iunGZZ2Y22FJobLSQZfP5KkXpEBxe9k6dTOmDVGmHJ4J1GGrCnz95UGZ362DwPK4YfKQ91EBiNjnzrGeCFO5HUN-9SSc74I-ucp1dqi831_kg', // 9 lake terrace
    'gps-cs-s/ANWiy9Tcm7p2CDtfKk0fIQetEfXXsh64Y9Uk9BQ59x7w0Ug3vqFhyHcChPGFG_VKR06CtS05QUJqJIdO3AfK3Cqt_eYbS5pERbTco6AMgfmsZc5sQFQcid0ycd-dpUeU7xNU46aVcbujtYK5xueg', // 10 beach
    'gps-proxy/ALd4DhGjbDUSInYfAC7N-yx8DRO-Oi4MGUS7xm8doQl-lzFie3_7WAjTdxqSw8RPx92Buy6SFwTYznSkFCOdbnaX5J4dxjysouDG5JuMkbrGg_VRtufzztQo5L31MTAm1P6-cI8C3h6Tex6FFzRf-aKGqlNVos9kLx00IAYgaUBosFtz5OPcGfFKcSUi1A', // 11 reception
  ],
  lido: [
    'gps-cs-s/ANWiy9TEU5JM903rm6d14EWipg6GLr0zpgVH65D2k0A5syirBVp0K4SF1_ONv0WWYqOiLTNproGHk3Ikz8bD5aN9UN9bQ1kW30SM-EcWq0QQeJ7ivTbs7VsB2McGG6oQ6sTF0EGlIL8G', // 0 house
    'gps-cs-s/ANWiy9Rm8lqVtJly_lz8MY2MRiVLVmrSdyDG6fpwjyhisEPOaxR1GTbUNp2i45vK5qf6j8TFMM5QSENyTBkO6OB6L_7TS_faxUzVNvAZ_E1ZCgnR8nujgN97uuc2aylxyJVhKJLXf12NmGhKxelo', // 1 lake shade
    'gps-cs-s/ANWiy9S4b97vTKob5iQz8BYwKovHqZjxJv3cPEjqD8O_nqQTNEDoitsIEdZrAe4aucSkbctJVFxpT6WYF_0MQIHm-mUMW2KP3-79FIUupeVC-SmjoFE-Xsh9a5neMaCj8K4Z22Wk0lEBrYvsZmHd', // 2 lake lawn
    'gps-cs-s/ANWiy9SMLqLllaR9ZSWShfUW_Tj3hdu3RTnf8JaQjj5w7tMGstP9zBvFt9Qq2E8G0I_pFhnf8EIZ8iqD4H5LZr4O1u5X2kkqA3A4wIUEAP-knZ0L8kUhM9g-ohaXILLm9EzrXu5n49DT', // 3 lakeside setup
    'gps-cs-s/ANWiy9QUfODnPgGL_8URmHU2Lqsah960gmOsb04859R-79BqKwQsQxJuxdQrFWIs9uSnyoI9_ZM8LhR2tK4qnDJPoymDlSzm83cpmkIWy3bBu-Xs9waJMSh9PekM8di5gdRUNBG3E810xEZdFPI', // 4 beach
    'gps-cs-s/ANWiy9Q8DMU9CaGuS3H0H8BV3c6Mqk78-WVwDDi4S5e8WlR1CfwtvlOu2TiFwmCBY_lvwghJul__SXj-Yn8cd4Nz9zLyKYqQgZjxq-n_ITeZ2o8yD_kxqKDb6cF-cTp3ZLOIHJo1-M4YFqR-_sk', // 5 bonfire
    'gps-cs-s/ANWiy9TxHvK7ctl5zdS0XXkQTgYcu0OYiU9opl3vpDF9loXtc5s-slwf1mqymlze1Xy-QNZTd5gBhVtJhOIzPjslxZH86KTrI3mhHftRuDED3eXSTl-aNlblhb7Xp_IERQ3X9o0a0AEuvHyAZr4', // 6 long table
    'gps-cs-s/ANWiy9SVed_3tS_8JDTxi40gUtY59B-9-Sa7ZTsGd5xZRgPbTd6RLeW85y2wNW_Eddt4nJrg-2oJyqg9A3zWZxhWOCO9mfFqFRmd93VULF5XdZSRlUGualelINIntVcJjZlrd6QqZDC08KhEgXQ-', // 7 dinner setup
    'gps-cs-s/ANWiy9SLSYLGOTBaf4zGmoT4N2qOMshrK3LNpRm4vJkiB0p7txtmoI76a4iqlYDcUt8UrUAciqyIpKVLWD7aiLmpQYcMuR6eJhlU_yNxDnuDhVOJyJT1ws3v_vynTypSGjnV1eQtsSo0-g', // 8 food
    'gps-cs-s/ANWiy9Tq4K1D884nVQaESSkMHibsmDc4H4Fl_6tsec6x6WqbRaYnT0UH3ipFiOCstjm_bj2lRJOqV-R89N967HRiTn8pYV5qnWGHJCBOEAQeb5RQOfTCC4p1J7pDey5itaI3GXEpsh2fRQ', // 9 lake trees
  ],
  dera: [
    'gps-cs-s/ANWiy9RG7v_sVyBD4zkfOTt_n95QTfRUa3VPoJhNXRV_ogHLFnVgbZFEHeNOC5LjUc4TdtigyQGO--IL1vx6aDjKrODk5lsxMomnMRjufiddl9T_alR6KlKD0TJVFvVBbDuJgPbNjYN4zpo7yHh0', // 0 building
    'gps-cs-s/ANWiy9TukrFlD6MjnQ3PXEyWYBsb2_MDZSELNCUP0ABMqEDzDZlrOuuClz2SfwlFz4LsgxF1-q9q_oR8TiuwCNcA2sNQrbmYmI9BNiU5ScQmIjrJS0CaODZAw09ufMPZXeuLQ7jzxFoHo4WWVppv', // 1 room
    'gps-cs-s/ANWiy9QxqKNNtK-Ac2bKCRTHfgOPN5Wy3Pl57WW7JMkn_E0GPMdpXsGgcURsgJxMDWy0IPa3DwODnDLs7_9CX0e4oaxOeHU0dwNK--59VhbJkLuATqYgYqReNQ9ZrtWdkRHstcQP9aQ-hH_odYXx', // 2 block
    'gps-cs-s/ANWiy9R9EKOZdGh0czIobdF8kLHir-pefqpFsq8EVtNwAbAG89vulW_EBiIUAUshG9_dkM97WOhSHDnEPp7eJTuMGD6kihuWxU1Lyo863dqfF-Po0r2a8gPvmdghWnwD7Pj0k1O6A83tvibV9GbI', // 3 dining
    'gps-cs-s/ANWiy9ROp6QO6jafRl0ETUZH6ZnCc5Y3_TAmPhKFEryzZMpwVup9lcYGTkTEeOZ4UVXvWEIcZbu7oTjZZlJOS2IPxTcNQU7s4BnQmWfFyYiXZL-a4WLbCZZaJMrR077zYwbP1OexD8Y-cKRAMUY6', // 4 kitchen
    'gps-cs-s/ANWiy9TyZvnIylxt1kxpD_0zll6jPQ2OIbh15ZXQBl4E2SBsbEwOVPFcXL_oYkGo4P4heKNBOPCsEIo25ec3oKYpm8yfrICWb5Gok3Rg6b-pVWLUtOzFvM7y8iU1L1lCxJ468WtC7yai98tD4uwY', // 5 bathroom
  ],
}
