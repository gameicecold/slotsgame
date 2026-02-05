// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { log } from "cc";
import { ExternalFun } from "../External/ExternalFun";
import { GlobalLanText } from "./GlobalLanText";

export class GlobalLanResource {
    public static downloadAllResource(){
        GlobalLanResource.downloadBdphone()
        GlobalLanResource.downloadShoonepNode()
        GlobalLanResource.downloadShoonepItem()
        GlobalLanResource.downloadWithBack()
        GlobalLanResource.downloadWithBackDetails()
        GlobalLanResource.downloadWithBackDetails_Brazil()
        GlobalLanResource.downloadWithdrawtip()
        GlobalLanResource.downloadFmfHeadLayer()
        GlobalLanResource.downloadCoinAction()
        GlobalLanResource.downloadHallGetCash()
        GlobalLanResource.downloadHallEventCenterLayer()
        GlobalLanResource.downloadFirstRecharge()
        GlobalLanResource.downloadGameListLayer()
        GlobalLanResource.downloadShareCinLayer()
        GlobalLanResource.downloadFirstShow()
        GlobalLanResource.downloadHallRoomTtem()
        GlobalLanResource.downloadRoomListLayer()
        GlobalLanResource.downloadShareTipsLayer()
        GlobalLanResource.downloadSignInLayer()
        GlobalLanResource.downloadSignDailyAwardItem()
        GlobalLanResource.downloadTurntableLayer()
        GlobalLanResource.downloadUFoUsmeInfo()
        GlobalLanResource.downloadUVip()
        GlobalLanResource.downloadVipCenterLayer()
        GlobalLanResource.downloadWebGameRoom()
        GlobalLanResource.downloadWkdaysItem()
        GlobalLanResource.downloadHallGameIcon()
        GlobalLanResource.downloadwaitfe()
        GlobalLanResource.downloadService()
        GlobalLanResource.downloadAbic()
        GlobalLanResource.downloadHallLeftActivityItem()
        GlobalLanResource.downloadRoomTop()
        GlobalLanResource.dowmloadBankruptcyActLayer()
        GlobalLanResource.downloadLimitedTimeGiftActLayer()
    }
    //绑定手机
    public static downloadBdphone(){
        let url_1 = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/bdphone/binding_phone_bg.png" 
        let url_2 = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/bdphone/btn_submit.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
    }
    //商城
    public static downloadShoonepNode(){
        let url_addchips = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/addchips/"
        let url_1 = url_addchips+"addchip_title.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 =  url_addchips+"shop_icon.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) 
        //
        let url_3 =  url_addchips+"reco.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3) 
        //
        let url_4 =  url_addchips+"Add Cash.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4) 

        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_5 =  url_commonnew+"common_bg_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5) 

        let url_6 =  url_addchips+"RechargeInformation.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6) 
    }
    //
    public static downloadShoonepItem(){
        // let url_hall_shop = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/hall_shop/"
        // for(let i = 1; i<13;i++){
        //     let url_1 = url_hall_shop+"jinbi"+i+".png" 
        //     ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1) 
        // }
    }
    //提现
    public static downloadWithBack(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
        //背景
        let url_0 = url_commonnew + "common_bg_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)
        //标题
        let url_1 = url_newwith + "withdraw_title_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //记录按钮
        let url_2 = url_newwith + "WithdrawRucord.png"  
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
        //金币图标
        let url_3 = url_commonnew + "common_coin.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3)
        //bank
        let url_4 = url_newwith + "withdraw_page_btn_1_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4)
        //填写信息按钮
        let url_5 = url_newwith + "BankAccount.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5) 
        //提现
        let url_6 = url_newwith + "Withdraw_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6) 
        //规则
        let url_7 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7)  
        //
        let url_8 = url_newwith + "withdraw_title_4.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8)  
        //
        let url_9 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9)  
        //
        let url_10 = url_newwith + "withdraw_title_3.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10)  
        //
        let url_11 = url_commonnew + "common_coin.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_11)  
        let url_12 = url_newwith + "btn_max.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_12)  
    }
    //提现信息
    public static downloadWithBackDetails(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
        //背景
        let url_0 = url_commonnew + "common_bg_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)
        //标题
        let url_1 = url_newwith + "withdraw_title_7.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //保存发送
        let url_6 = url_newwith + "btn_withdraw_sbmit.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6)
    }
     //提现信息
     public static downloadWithBackDetails_Brazil(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
        //背景
        let url_0 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)
        //标题
        let url_1 = url_newwith + "withdraw_title_7.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //保存发送
        let url_6 = url_newwith + "btn_withdraw_sbmit.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6) 
     }     
     //提现说明
     public static downloadWithdrawtip(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
        //背景
        let url_0 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)
         //
        let url_1 = url_commonnew + "tips.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 = url_commonnew + "btn_cancel.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
     }
    //选择头像
    public static downloadFmfHeadLayer(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_userinfo = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/userinfo/"
        //背景
        let url_0 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)
        //
        let url_1 = url_userinfo + "change_head_title.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //plist
        let headplist_url = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/headplist/im_head2";
        ExternalFun.getInstance().loadRemotePlist(headplist_url, null, "");

        let gamehead_url = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/headplist/gamehead";
        ExternalFun.getInstance().loadRemotePlist(gamehead_url, null, "");
    }
    //获取金币动画
    public static downloadCoinAction(){
        let url_coin_ani = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/coin_ani/"
        let url_1 = url_coin_ani + "coin_action_icon.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_coinani = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/coinani/gold_ani"
        ExternalFun.getInstance().loadRemotePlist(url_coinani, null, "");
    }
    //领取奖励动画
    public static downloadHallGetCash(){
         let url_prizeaward = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/prizeaward/"
         let url_1 = url_prizeaward + "CashArrived_bg.png" 
         ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1) 
         //
         let url_2 = url_prizeaward + "oneResultBg.png" 
         ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
         //
         let url_3 = url_prizeaward + "receve.png" 
         ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3)
 
        //  let url_daygoldicon = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/daygoldicon/"
        //  let url_4 = url_daygoldicon + "icon_04.png" 
        //  ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4)
    }
    //活动中心
    public static downloadHallEventCenterLayer(){
        let url_eventCenter = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/eventCenter/"
        let url_1 = url_eventCenter + "title.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1) 
        //
        let url_2 = url_eventCenter + "bindphone_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
        //
        let url_3 = url_eventCenter + "bindphone_btn.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3)
        //first charge
        let url_4 = url_eventCenter + "recharge_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4)
        let url_5 = url_eventCenter + "recharge_btn.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5)
      
        let url_8 = url_eventCenter + "weekcard/weekcard_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8)
        let url_9 = url_eventCenter + "weekcard/btn_weekcard.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9)
        //checkin
        let url_10 = url_eventCenter + "checkin_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10)
        let url_11 = url_eventCenter + "checkin_btn.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_11)
        //vip
        let url_12 = url_eventCenter + "vip/vip_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_12)
        let url_13 = url_eventCenter + "vip/vip_btn.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_13)
        //dailyrechargerebate
        let url_14 = url_eventCenter + "dailyRechargeRebate/daily_total_recharge_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_14)
        let url_15 = url_eventCenter + "dailyRechargeRebate/btn_get.png" 
        let url_16 = url_eventCenter + "dailyRechargeRebate/img_receive.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_15)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_16)
       
        //dailyCodeRebate
        let url_17 = url_eventCenter + "dailyCodeRebate/daily_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_17)
        let url_18 = url_eventCenter + "dailyCodeRebate/img_jinbi.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_18)
        let url_19 = url_eventCenter + "dailyCodeRebate/btn_rewards.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_19)
        //weeklyCodeRebate
        let url_20 = url_eventCenter + "weeklyCodeRebate/weekly_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_20)
        let url_21 = url_eventCenter + "weeklyCodeRebate/receive.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_21)
        let url_22 = url_eventCenter + "weeklyCodeRebate/receive3.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_22)
    }
    //首冲
    public static downloadFirstRecharge(){
        let url_firstrecharge = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/firstrecharge/"
        let url_1 = url_firstrecharge + "bg.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 = url_firstrecharge + "imgReceive.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
        //
        let url_3 = url_firstrecharge + "receive.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3)
    }
    //游戏类型切换
    public static downloadGameListLayer(){
        let url_hallbtn = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/hallGameList/hallbtn/"
        let url_1 = url_hallbtn + "btn_popular_1.png"
        let url_2 = url_hallbtn + "btn_popular_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
        
        let url_3 = url_hallbtn + "btn_casino_1.png"
        let url_4 = url_hallbtn + "btn_casino_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4)
        
        let url_5 = url_hallbtn + "btn_slots_1.png"
        let url_6 = url_hallbtn + "btn_slots_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6)
        
        let url_7 = url_hallbtn + "btn_poker_1.png"
        let url_8 = url_hallbtn + "btn_poker_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8)
    
        let url_9 = url_hallbtn + "btn_like_1.png"
        let url_10 = url_hallbtn + "btn_like_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10)
    }
    //邀请好友
    public static downloadShareCinLayer(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_referrals = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/referrals/" 
        //
        let url_1 =  url_commonnew+"common_bg_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 = url_referrals+"pic_superstar_title.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) // 
        //
        let url_3 = url_referrals+"btn_superstar_history.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3) 
        //
        let url_4 = url_referrals+"btn_superstar_orange.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4) 
        //
        let url_5 = url_referrals+"btn_superstar_copylink.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5) 
        //
        let url_6 = url_referrals+"btn_superstar_ico01.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6) 
        let url_7 = url_referrals+"btn_superstar_ico02.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7) 
        let url_8 = url_referrals+"pic_superstar_new.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8) 
        let url_9 = url_referrals+"pic_superstar_old.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9) 
        let url_10 = url_commonnew+"common_coin.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10) 
    }
    //新用户登录送50动画
    public static downloadFirstShow(){
        //图
        let url_firsthand = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/firsthand/" 
        let url_1 =  url_firsthand+"first_hand_title_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)

        let url_2 =  url_firsthand+"first_hand_title_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)

        let url_3 =  url_firsthand+"btn_get.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3)

        let url_4 =  url_firsthand+"btn_playnow.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4)
    }
    //游戏房间列表
    public static downloadHallRoomTtem(){
         let url_NewRoomlist = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/NewRoomlist/" 
         //
         let url_1 =  url_NewRoomlist+"btn_join.png" 
         ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
         let url_2 =  url_NewRoomlist+"btn_addcash.png" 
         ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
    }
    //游戏房间
    public static downloadRoomListLayer(){
        let url_NewRoomlist = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/NewRoomlist/" 
        let url_1 =  url_NewRoomlist+"bt_cash_down.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        let url_2 =  url_NewRoomlist+"bt_practice_down.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
    }
    //分享
    public static downloadShareTipsLayer(){
        let url_refergo = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/refergo/" 
        //
        let url_1 =  url_refergo+"pic_invitenow.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        let url_2 =  url_refergo+"btn_invitenow.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
    }
    //签到
    public static downloadSignInLayer(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_chcekin = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/checkin_pic/"
        let url_1 = url_chcekin+"img_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 =  url_chcekin+"title_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) 
        //
        let url_3 =  url_chcekin+"title_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3) 
        //
        let url_4 =  url_chcekin+"noweekly.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4) 
        //
        let url_5 =  url_chcekin+"weekly.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5) 
        //
        let url_6 = url_commonnew+"common_bg_3.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6)
        //
        let url_7 = url_chcekin+"btn_tibindphone.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7)

        // //宝箱动画
        // for (let index = 0; index <4; index++) {
        //     let pNode = this.bottom_node.getChildByName(`dayAwardItem${index+1}`)
        //    // pNode.getComponent(SignDailyAwardItem).initRemote()
        // }
    }
    //签到图
    public static downloadSignInItem(){
        let url_chcekin = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/checkin_pic/"
        //
        let url_2 =  url_chcekin+"img_select2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) 
        //
        let url_3 =  url_chcekin+"re_signing.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3) 
        //
        let url_4 =  url_chcekin+"tomorrow.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4) 
    }
    //签到宝箱动画
    public static downloadSignDailyAwardItem(){
        let testAni = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/boxGifts"
        let testFileName ="gift37"
        ExternalFun.getInstance().loadRemoteSkeleton(testAni,testFileName, null) 
    }
    //轮盘
    public static downloadTurntableLayer(){
        let url_luckyspin = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/luckyspin/"
        let url_1 = url_luckyspin+"turntable_di2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 =  url_luckyspin+"spin_btn_nofree.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) 
    }
     //用户信息
     public static downloadUFoUsmeInfo(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_userinfo = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/userinfo/"
        let url_1 = url_userinfo+"Information.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 =  url_commonnew+"common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) 
        //
        let url_3 =  url_userinfo+"ExitGame.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3) 
        //
        let url_4 =  url_userinfo+"Logout.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4) 
        //
        let url_5 =  url_userinfo+"bindphone.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5) 
        //
        let url_6 =  url_userinfo+"bindphone.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6) 
        //
        let url_7 =  url_userinfo+"bindphone.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7) 

        let url_8 =  url_userinfo+"btn_setting_on.png" 
        let url_9 =  url_userinfo+"btn_setting_off.png" 
       
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9)  
       
        let url_10 =  url_userinfo+"music.png" 
        let url_11 =  url_userinfo+"sound.png" 
        let url_12 =  url_userinfo+"Vibretion.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_11)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_12)
     }
    //VIP
    public static downloadUVip(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_joinviptip = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/joinviptip/"
        //背景
        let url_0 = url_commonnew + "common_bg_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)
        //
        let url_1 = url_joinviptip + "premium_title.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 = url_joinviptip + "premium_bg.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
    }
    //等级VIP
    public static downloadVipCenterLayer(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_vipCenter = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/vipCenter/"
        let url_1 = url_vipCenter+"title_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 =  url_vipCenter+"img_your_level.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) 
        //
        let url_3 =  url_vipCenter+"next_level.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3) 
        //
        // let url_4 =  url_vipCenter+"img_tital.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4) 
    }
    //web进入房间
    public static downloadWebGameRoom(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_NewRoomlist = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/NewRoomlist/" 
        //
        let url_1 =  url_NewRoomlist+"bt_cash_down.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        let url_2 =  url_NewRoomlist+"bt_practice_down.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)

        let url_3 =  url_commonnew+"common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3)

        let url_4 =  url_commonnew+"tips.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4)
    }
    //周卡
    public static downloadWkdaysItem(){
        let url_texture = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/weekcard/"
        let url_1 = url_texture+"week_bg.png" 
        let url_0 = url_texture+"month_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)

        let url_2 =  url_texture+"baifenbi.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) 

        let url_3 =  url_texture+"btn_receive.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3) 

        let url_4 = url_texture+"time_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4) 

        let url_5 = url_texture+"imgReceive.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5) 
  
        // let url_images = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/daygoldicon/"
        // let url_6 = url_images+"icon_02.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6) 
        // let url_7 = url_images+"icon_06.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7) 
    }
    //大厅图标
    public static downloadHallGameIcon(){
        let url_hot = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/hot"
        ExternalFun.getInstance().loadRemoteSkeleton(url_hot,"hot", null) 
        let url_NewRoomlist = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/NewRoomlist/"
        //
        let url_0 = url_NewRoomlist + "NEW.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)
    }
    //等待动画
    public static downloadwaitfe(){
        let url_loading = GlobalLanText.lanDownLoadUrl + "loading"
        ExternalFun.getInstance().loadRemoteSkeleton(url_loading,"loading", null) 
    }
    //客服
    public static downloadService(){
        let url_service_pic = GlobalLanText.lanDownLoadUrl + "tfonzt/service_pic/"
        let url_1 = url_service_pic+"common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)
        //
        let url_2 =  url_service_pic+"CustomService.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2) 
        //       
        let url_3 =  url_service_pic+"service_open.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3) 
    }
    //tip
    public static downloadAbic(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_0 = url_commonnew + "common_bg_3.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0)

        let url_1 = url_commonnew + "tips.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)

        let url_2 = url_commonnew + "btn_cancel.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)
    }
    public static downloadHallLeftActivityItem(){
        let url_LuckTurn = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/LuckTurn"
        ExternalFun.getInstance().loadRemoteSkeleton(url_LuckTurn,"spin_icon", null) 
        let url_binging = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/binging"
        ExternalFun.getInstance().loadRemoteSkeleton(url_binging,"yonghuxinxi-icon", null) 
        let url_bankruptcyActivity = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/bankruptcyActivity"
        ExternalFun.getInstance().loadRemoteSkeleton(url_bankruptcyActivity,"great_deals", null) 
        let url_limitedTimeGiftActivity = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/LimitedTimeGiftActivity"
        ExternalFun.getInstance().loadRemoteSkeleton(url_limitedTimeGiftActivity,"Crzay_sale", null) 
    }
    public static downloadRoomTop(){
        //周卡
        let url_WeeklyVip = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/WeeklyVip"
        ExternalFun.getInstance().loadRemoteSkeleton(url_WeeklyVip,"WeeklyVip", null) 
        //签到
        let url_DailyCashBack = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/DailyCashBack"
        ExternalFun.getInstance().loadRemoteSkeleton(url_DailyCashBack,"7luck", null) 
        //首冲
        let url_GradationRecharge = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/GradationRecharge"
        ExternalFun.getInstance().loadRemoteSkeleton(url_GradationRecharge,"GradationRecharge", null) 
        //邀请
        let url_Invite = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/Invite"
        ExternalFun.getInstance().loadRemoteSkeleton(url_Invite,"Invite", null) 
        //vip
        let url_Vip = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/Vip"
        ExternalFun.getInstance().loadRemoteSkeleton(url_Vip,"Vip", null) 
        //lobycion
        let url_lobycoin = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/lobycoin"
        ExternalFun.getInstance().loadRemoteSkeleton(url_lobycoin,"lobycoin", null) 
        //ADDCOIN
        let url_add_cash = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/add_cash"
        ExternalFun.getInstance().loadRemoteSkeleton(url_add_cash,"add_cash", null) 
    }
    public static downloadLogonLayer(){
        let url_hall_girl = GlobalLanText.lanDownLoadUrl + "tfonzt/hall_girl"
        ExternalFun.getInstance().loadRemoteSkeleton(url_hall_girl,"hall_girl", null) 
    }
    public static dowmloadBankruptcyActLayer(){
        let url_bankruptcyActivity = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/bankruptcyActivity/"
        let url_1 = url_bankruptcyActivity + "bg.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)  
    }
    public static downloadLimitedTimeGiftActLayer(){
        let url_limitedTimeGiftActivity = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/limitedTimeGiftActivity/"
        let url_1 = url_limitedTimeGiftActivity + "bg_img.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1)  
        //
        let url_2 = url_limitedTimeGiftActivity + "pay_img.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2)  
    }
}
