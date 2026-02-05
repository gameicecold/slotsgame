import { assetManager, _decorator, Component, log, Node, Prefab, instantiate, director, sp, Texture2D, ImageAsset, SpriteFrame, isValid, Asset } from 'cc';
import { AudioPlay } from '../../../../../Script/External/AudioPlay';
import { GameFrameEngine } from '../../../../../Script/Model/GameFrameEngine';
import { SceneConst } from '../../../../../Script/Model/SceneConst';
import SceneManager from '../../../../../Script/Model/SceneManager';
import { GlobalUserItem } from '../../../../../Script/Model/GlobalUserItem';
import { HallHttpDataMgr } from '../../External/HallDataMgr';
import { HttpMgr } from '../../../../../Script/Net/HttpMgr';
import { ExternalFun } from '../../../../../Script/External/ExternalFun';
import { HUITYPE, PersistRootMgr } from '../../public/PersistRootMgr';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';

const { ccclass, property } = _decorator;
@ccclass('LBGameBase1')
export class LBGameBase1 extends Component {


    // start() {

    // }
    // @property(Prefab)
    // addcash: Prefab = null;
    // @property(Prefab)
    // firstChargePre: Prefab = null;
    // @property(Prefab)
    // bankruptcyActivityPre: Prefab = null;

    onShow() {
        log("[LBGameBase1] onShow")
        AudioPlay.getInstance().resumeMusic();
    }

    //退出桌子，进行换桌
    onExitTable(): void {
        log("[LBGameBase1] onExitTable");
        if (GameFrameEngine.getInstance().bChangeDesk) return;
        // if (!GlobalUserItem.bauAutoLoginout)
        //     GlobalUserItem.TDOnEvent("AB_play_match", "time", ExternalFun.CalculationGameNumber(GlobalUserItem.playGameNumber))
        GlobalUserItem.bBackFromGame = true
        GlobalUserItem.gameLogonTimes = 2
        GlobalUserItem.packageGoHomeCnt = 2

        // ExternalFun.releaseRes("Hall", "")
        // assetManager.removeBundle(assetManager.getBundle("Hall"));
        // assetManager.downloader["init"]('');

        director.stopAnimation()
        let hBd = assetManager.getBundle("Hall");
        SceneManager.getInstance().runScene(SceneConst.MAIN_SCENE, GlobalLanText.getLoadDir(), false, true, hBd, null, () => {
            let gBd = assetManager.getBundle(ExternalFun.getGname(GlobalUserItem.gameKindId))
            if (gBd) {
                let info = gBd.getDirWithPath("")
                info.forEach((value) => {
                    gBd.release(value.path, value.ctor);
                })
                log("[LBGameBase1] release Assert ok")
                assetManager.removeBundle(gBd);
            }

            // SceneConst.SCENE_HALL_CLEAR_DIR.forEach(function(str){
            //     let dirInfo = hBd.getDirWithPath(str)
            //     dirInfo.forEach(function(dAst){
            //         let skd:sp.SkeletonData = hBd.get(dAst.path, sp.SkeletonData);
            //         if(skd && !isValid(skd.textures[0], true)){
            //             let t2d = hBd.get(dAst.path + "/texture", Texture2D)
            //             if(!t2d || !isValid(t2d, true)){
            //                 log("[onExitTable] may be error", dAst.path);
            //             }else{
            //                 skd.textures = [t2d];
            //             }
            //         }else{
            //             // log("[onExitTable] not need")
            //         }
            //     })
            // })
        });
        
        // SceneManager.getInstance().runScene(SceneConst.MAIN_SCENE, "images", false, false, null, () => {
        //     // assetManager.getBundle(ExternalFun.getGname(GlobalUserItem.gameKindId)).releaseAll()
        //     let gBd = assetManager.getBundle(ExternalFun.getGname(GlobalUserItem.gameKindId))
        //     if (gBd) {
        //         let info = gBd.getDirWithPath("")
        //         info.forEach((value) => {
        //             gBd.release(value.path)
        //         })
        //         log("[LBGameBase1] release Assert ok")
        //         assetManager.removeBundle(gBd);
        //     }
        //     // gBd.release(gBd.base);
        // });

        // SceneManager.getInstance().runScene(SceneConst.MAIN_SCENE)
        // 增加
        GlobalUserItem.nCurrentIsInGame = 0;
    }

    onEventUserEnter(wTableID, wChairID, userItem) {
        log("[LBGameBase1] onEventUserEnter")
    }

    showShopLayer() {
        // 获取 数据
        let roomInCallBack = function (err, pRoomInfo) {
            log("[getRoomInRechargeInfo]", pRoomInfo)
            
            if (pRoomInfo.code == 200) {
                if (pRoomInfo.data.isBuyFirstRecharge) { //首冲
                    PersistRootMgr.getInstance().addLayer(HUITYPE.LAYER_FIRST_RECHARGE)
                    //    let bundle = assetManager.getBundle('Hall');
                    // var firstrecharge = instantiate(ExternalFun.getBundlePrefabNode(bundle,"FZszkt/firstrecharge"));
                    // let _firstrecharge = instantiate(firstrecharge);
                    // this.node.addChild(_firstrecharge);
                } else if (pRoomInfo.data.isDailyBankruptcyGiftKit) { //破产
                    PersistRootMgr.getInstance().addLayer(HUITYPE.LAYER_BANKRUPTCY_ACTIVITY)
                } else {
                    let callBack = function (err, pInfo) {
                        log("[addAddCashLayer]", pInfo)
                        if (pInfo.code == 200) {
                            HallHttpDataMgr.getInstance().shopConfList = pInfo.data;
                            //商城
                            PersistRootMgr.getInstance().addLayer(HUITYPE.LAYER_ADDCASH)
                        } else {
                            //提示错误信息
                            ExternalFun.getToastLayer().showToast(2, pInfo.msg);
                        }
                    }
                    // 请求商城信息
                    HttpMgr.getInstance().getShopInfo(callBack);
                }
            } else {
                //提示错误信息
                ExternalFun.getToastLayer().showToast(2, pRoomInfo.msg);
            }
        }
        // 请求拉起哪种界面
        HttpMgr.getInstance().getRoomInRechargeInfo(roomInCallBack);
    }
}


