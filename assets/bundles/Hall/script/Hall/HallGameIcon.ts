// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, assetManager, Component, Label, log, Node, sp, Sprite, sys, tween, v3 } from 'cc';
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';
import { ExternalFun } from '../../../../Script/External/ExternalFun';
const {ccclass, property} = _decorator;

@ccclass('HallGameIcon')
export default class HallGameIcon extends Component {

    @property(Node)
    iconAni: Node = null;

    @property(Node)
    iconImage: Node = null;

    @property(Node)
    newIcon:Node = null;

    @property(Node)
    handAni:Node = null;

    @property(Node)
    hotAni:Node = null;

    @property(Label)
    pShowLb:Label = null;

    // LIFE-CYCLE CALLBACKS:

     onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
            this.initRemoteAni()
        }
     }

    start () {
        if(this.pShowLb){
            this.pShowLb.node.parent.active = true
            let currentValue = Math.floor(Math.random() * 1000) + 3000;
            this.pShowLb.string = currentValue + ""
            let ani1 = tween()
            .delay(60)
            .call(()=>{
                const delta = Math.floor(Math.random() * 601) - 300;
                currentValue += delta;
                this.pShowLb.string = currentValue + ""
            })

            tween(this.pShowLb.node).repeatForever(ani1).start()

        }
        if(this.newIcon){
            let sAni = tween()
            .to(.5, {scale:v3(.8,.8,.8)})
            .to(.5, {scale:v3(1,1,1)})
            .to(.5,{scale:v3(1.2,1.2,1.2)})

            tween(this.newIcon).repeatForever(sAni).start()
        }
    }
    
    initRemote(){
        //let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_NewRoomlist = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/NewRoomlist/"
        //背景
        let url_0 = url_NewRoomlist + "NEW.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,this.newIcon.getComponent(Sprite))
    }
    initRemoteAni(){
        //周卡
        let url_hot = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/hot"
        let Spk_1 = this.hotAni.getComponent(sp.Skeleton)
        ExternalFun.getInstance().loadRemoteSkeleton(url_hot,"hot", Spk_1,"animation") 
    }
    initAniData(aniData, aniName = "newAnimation"){
        if(sys.isNative){
            setTimeout(()=>{
                // this.iconAni.getComponent(sp.Skeleton).clearAnimations()
                // log("[initAniData]", JSON.stringify(aniData))
                this.iconAni.getComponent(sp.Skeleton).setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
    
                this.iconAni.getComponent(sp.Skeleton).skeletonData = aniData;
                
                // this.iconAni.getComponent(sp.Skeleton).animation = "newAnimation";
                this.iconAni.getComponent(sp.Skeleton).premultipliedAlpha = false;
                this.iconAni.getComponent(sp.Skeleton).setAnimation(0, aniName, true)

            }, 100)
        }else{
            // this.iconAni.getComponent(sp.Skeleton).clearAnimations()
            // log("[initAniData] aniData", aniData)
            this.iconAni.getComponent(sp.Skeleton).setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)

            this.iconAni.getComponent(sp.Skeleton).skeletonData = aniData;
            
            // this.iconAni.getComponent(sp.Skeleton).animation = "newAnimation";
            this.iconAni.getComponent(sp.Skeleton).premultipliedAlpha = false;
            this.iconAni.getComponent(sp.Skeleton).setAnimation(0, aniName, true)

            // this.iconAni.getComponent(sp.Skeleton).setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
        }
        
        this.iconImage.active = false;
        this.iconAni.active = true;
    }

    private m_gPic = {
        101: "",
        353: "",
        354: "",
        119: "pic_hall_slots",
        10007: "",
        103: "",
        3017: "pic_hall_olympus",
        5007: "pic_hall_ox",
        3014: "",
        5006: "pic_hall_tiger",
        5002: "pic_hall_joiker",
        3020: "pic_hall_halloween",
        5004: "pic_hall_aztec",
        3018: "",
        3016: "",
        3015: "",
    }

    initNewPicInfo(gameid){
        // get pic info by gameid
        gameid = Number(gameid)
        let picN = this.m_gPic[gameid]
        if(picN){
            let strPath = `gamepic/${picN}`
            let bd = assetManager.getBundle('Hall');
            let Image = ExternalFun.getSingleSpriteFrame(strPath, bd)
            this.iconImage.getComponent(Sprite).spriteFrame = Image
            this.iconAni.active = false;
            this.iconImage.active = true;
        }
    }

    initImageData(gameId){
        let bd = assetManager.getBundle('Hall');
        let iconPath = `gdHall/game_icon/netGameIcon/net_icon_${gameId}`
        // let Image= ExternalFun.getAtlasSpriteFrame(iconPath,`net_icon_${gameId}`, bd);
        let Image = ExternalFun.getSingleSpriteFrame(iconPath, bd)
        if(Image){
        }else{
            log("缺图ICON gameId >>>>>>>>>>>>>>> "+gameId)
        }
        this.iconImage.getComponent(Sprite).spriteFrame = Image
        this.iconImage.setScale(v3(0.5,0.5,0.5))
        this.iconAni.active = false;
        this.iconImage.active = true;
    }
    
    initOtherInfo(gInfo){
        if(!gInfo) return;
        let flg = gInfo["gameFlag"]

        this.newIcon.active = flg.indexOf("1")!= -1
        this.hotAni.active = flg.indexOf("2")!=-1;
        this.handAni.active = flg.indexOf("3")!=-1;

        // 特判动画不一致
        if(gInfo.kindId!= undefined && (gInfo.kindId == 353 || gInfo.kindId == 101 || gInfo.kindId == 3014 || gInfo.kindId == 119)){
            this.iconAni.position = v3(0,0,0); 
            // this.iconAni.y = 0;
        }

    }

    // update (dt) {
    //     this.iconAni.getComponent(sp.Skeleton).updateAnimation(dt);
    // }
}
