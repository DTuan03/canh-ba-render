import React from "react";
import { Composition, Still } from "remotion";
import { BrandAvatar, BrandAvatarB, BrandAvatarC, BrandCover, BrandCoverB, BrandCoverC, BrandYoutubeB } from "./Brand";
import { Catalog, CastSheet } from "./Catalog";
import { NhanVatThu } from "./NhanVatThu";
import { ReelEnd, ReelHook } from "./Reel";
import { SceneSheet } from "./SceneSheet";
import { Story } from "./Story";
import timings from "./timings.json";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StoryVideo" component={Story} durationInFrames={timings.total} fps={30} width={1080} height={1920} />
    <Composition id="SceneSheet" component={SceneSheet} durationInFrames={3000} fps={30} width={2160} height={960} defaultProps={{ page: 0 }} />
    <Still id="NhanVatThu" component={NhanVatThu} width={2440} height={4020} />
    <Still id="CastSheet" component={CastSheet} width={2440} height={3500} />
    <Still id="BrandAvatar" component={BrandAvatar} width={720} height={720} />
    <Still id="BrandCover" component={BrandCover} width={1640} height={624} />
    <Still id="BrandAvatarB" component={BrandAvatarB} width={720} height={720} />
    <Still id="BrandCoverB" component={BrandCoverB} width={1640} height={624} />
    <Still id="BrandYoutubeB" component={BrandYoutubeB} width={2560} height={1440} />
    <Still id="BrandAvatarC" component={BrandAvatarC} width={720} height={720} />
    <Still id="BrandCoverC" component={BrandCoverC} width={1640} height={624} />
    <Still id="ReelHook" component={ReelHook} width={1080} height={1920} defaultProps={{ l1: "ĐỨA BÉ CHẾT TRONG", l2: "KHO THÓC ĐẦY" }} />
    <Still id="ReelEnd" component={ReelEnd} width={1080} height={1920} defaultProps={{ title: "MA XÓ NHÀ BÁ HỘ TOÀN" }} />
    <Still id="Catalog" component={Catalog} width={2440} height={6450} />
  </>
);
