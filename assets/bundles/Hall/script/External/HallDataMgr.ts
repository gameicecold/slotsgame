
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { tagGameKindItem } from "../../../../Script/Head/CMD_Logon";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";

enum RewardType {
    Re_gold = 1,//1 现金 
    Re_bonus = 2,//2 cashback
    Re_PHONE = 3,
    Re_MT = 4,

}
export class HallDataMgr {

    private static instance: HallDataMgr = null;
    public static getInstance(): HallDataMgr {
        if (null == this.instance) {
            this.instance = new HallDataMgr();
        }
        return this.instance;
    }
    public bhasEnterShare = false;

    public _googleShoItems: Array<any> = [];
    // public GameConfigServer: CMD_ConfigServer = null;

    // public cashGainInfo: CMD_LoadEveryDayLogonReword = null;

    // public withdrawList: Array<tagCashOutChildItem> = [];
    // public UPIandBankInfo = null;
    // public OrderListHead: DBO_TransferOrderListHead = null;
    // public CMD_GetUserTransferInfo: CMD_GetUserTransferInfo = null;

    // // public DayConflist:Array<tagDayCardItem> = [];
    // // public DayState:DBO_DayCardConfig = null;
    // public WkDayConflist: Array<tagDayCardItemGold> = [];
    // public shareChildList: Array<tagShareChildItem> = [];

    // // public shareInfo:DBO_ShareUserPageHead = null;
    // public shareInfo2: DBO_ShareUserPageHeadGold = null;
    // public pddinfo: DBO_PDDPageInfo = null;
    // public shareDayItemList: Array<tagShareDayCollectItem> = [];
    // public sharePersonList: Array<tagSharePersonCollectItem> = [];
    // public tagSharePDDList: Array<tagSharePddChildItem> = [];

    // // 记录当前进入的房间信息
    // public roomInfo = null;
    // //roundconf
    // public allRoundList: Array<tagRoundCofigItem> = [];
    // public roundNormalList: Array<tagRoundCofigItem> = [];
    // public roundDiondList: Array<tagRoundCofigItem> = [];
    // public setRoundList(list: Array<tagRoundCofigItem>) {
    //     HallDataMgr.getInstance().allRoundList = list;
    //     //1 普通转盘 2钻石转盘
    //     this.roundNormalList = [];
    //     this.roundDiondList = [];
    //     for (let i = 0; i < list.length; i++) {
    //         var info = list[i];
    //         if (info.RoundType == 1) {
    //             this.roundNormalList.push(info);
    //         } else if (info.RoundType == 2) {
    //             this.roundDiondList.push(info);
    //         }
    //     }
    // }

    // //new roundconf
    // public turntableData: turntableInfo = null;
    // public RtableInfo: CMD_TurnTableInfoResult = null;
    // public curRondListNew: Array<tagRoundCofigItemNew> = [];

    getRewardNameByType(rewordType) {
        var name = "gods_";
        switch (rewordType) {
            case RewardType.Re_gold:
                name += 1;
                break;
            case RewardType.Re_bonus:
                name += 2;
                break;
            case RewardType.Re_PHONE:
                name += 3;
                break;
            case RewardType.Re_MT:
                name += 4;
                break;
        }
        return name;
    }

    getRewardNameByType2(rewordType, num = 0) {
        var name = "rudtggd_";
        switch (rewordType) {
            case RewardType.Re_gold:
                name += "g_";
                var per = 0;
                if (num >= 0 && num <= 100) {
                    per = 1;
                } else if (num > 100 && num <= 200) {
                    per = 2;
                } else if (num > 200 && num <= 300) {
                    per = 3;
                } else if (num > 300 && num <= 400) {
                    per = 4;
                } else {
                    per = 4;
                }
                name += per;
                break;
            case RewardType.Re_bonus:
                name += "b";
                break;
            case RewardType.Re_PHONE:
                name += "3";
                break;
            case RewardType.Re_MT:
                name += "4";
                break;
        }
        return name;
    }

    getRewardNameByType3(cash, bonus) {
        var name = "rudtggd_";
        if (bonus != 0) {
            var per = 0
            if (bonus >= 0 && bonus <= 100) {
                per = 1;
            } else if (bonus > 100 && bonus <= 200) {
                per = 2;
            } else if (bonus > 200 && bonus <= 300) {
                per = 3;
            } else {
                per = 4;
            }
            name += "g_" + per
        } else if (cash != 0) {
            var per = 0
            if (cash >= 0 && cash <= 100) {
                per = 1;
            } else if (cash > 100 && cash <= 200) {
                per = 2;
            } else if (cash > 200 && cash <= 300) {
                per = 3;
            } else {
                per = 4;
            }
            name += "g_" + per
        } else {
            name += "b"
        }
        return name;
    }

    //签到状态
    // public signInfo: CMD_CheckInInfo = null;

    // public vpconfig: CMD_UserVipConfigResult = null;
    // public vplevleConfigList: Array<tagVipLevelConfig> = [];
    // public getTotalExp(nextlv) {
    //     var total = 0;
    //     for (let i = 0; i <= this.vplevleConfigList.length; i++) {
    //         var info = this.vplevleConfigList[i];
    //         if (info.cbLevelID == nextlv) {
    //             total = info.PayAmount;
    //             break;
    //         }
    //     }
    //     return total;
    // }

    // private _kycInof:JZGame.KycInfo = null;
    // get KycInfo():JZGame.KycInfo{
    //     return this._kycInof;
    // }
    // set KycInfo(info:JZGame.KycInfo){
    //     this._kycInof = info;
    // }

    // public ClientUserInfo:JZGame.ClientUser = null;
    // public setClientUserInfo(clientUser){
    //     if(clientUser){
    //         this.ClientUserInfo = clientUser;
    //     }
    // }

    // removeKycInfo(ID,bindType){
    //     if(!this.KycInfo){
    //         return;
    //     }

    //     if(bindType == JZGame.KycType.UPI){
    //         for(let i=0;i<this.KycInfo.userUPIInfo.length;i++){
    //             let info = this.KycInfo.userUPIInfo[i];
    //             if(ID == info.ID){
    //                 this.KycInfo.userUPIInfo.splice(i,1);
    //             }
    //         }
    //     }else if(bindType == JZGame.KycType.PANCODE){
    //         for(let i=0;i<this.KycInfo.userPanCardInfo.length;i++){
    //             let info = this.KycInfo.userPanCardInfo[i];
    //             if(ID == info.ID){
    //                 this.KycInfo.userPanCardInfo.splice(i,1);
    //             }
    //         }
    //     }else if(bindType == JZGame.KycType.BANK){
    //         for(let i=0;i<this.KycInfo.userBankInfo.length;i++){
    //             var info = this.KycInfo.userBankInfo[i];
    //             if(ID == info.ID){
    //                 this.KycInfo.userBankInfo.splice(i,1);
    //             }
    //         }
    //     }
    // }

    // addKycInfo(info,bindType){
    //     if(!this.KycInfo){
    //         return;
    //     }
    //     if(bindType == JZGame.KycType.UPI){
    //         this.KycInfo.userUPIInfo.push(info);
    //     }else if(bindType == JZGame.KycType.PANCODE){
    //         this.KycInfo.userPanCardInfo.push(info);
    //     }else if(bindType == JZGame.KycType.BANK){
    //         this.KycInfo.userBankInfo.push(info);
    //     }
    // }

    public wServerID = null;//kindid
    public togName = "";
    //获取游戏信息
    getGameInfo(nKindID): tagGameKindItem {
        if (nKindID == null) return null;
        var gameNum = GlobalUserItem.listGameInfo.length;
        for (var i = 0; i < gameNum; i++) {
            var info: tagGameKindItem = GlobalUserItem.listGameInfo[i];
            if (nKindID == info.dwKindID) {
                return info;
            }
        }
        return null;
    }
    getCurGameConfigInfo(): tagGameKindItem {
        var info = this.getGameInfo(this.wServerID);
        return info;
    }
    clearGameInfo() {
        this.wServerID = null;
    }

    private kingdIDMap = null;
    //根据kingid不是maskid
    getGameListMapById() {
        var localgamelist: Array<any> = GlobalUserItem.getDefaultKindList();
        if (!this.kingdIDMap) {
            this.kingdIDMap = Object.create(null);
            var mapLocal = Object.create(null);
            for (let i = 0; i < localgamelist.length; i++) {
                let dwKindID = localgamelist[i];
                mapLocal[dwKindID] = 1;
            }
            var serverGameList = GlobalUserItem.listGameInfo;
            for (let i = 0; i < serverGameList.length; i++) {
                let info: tagGameKindItem = serverGameList[i];
                if (mapLocal[info.dwKindID]) {
                    this.kingdIDMap[info.dwKindID] = info;
                }
            }
        }
        return this.kingdIDMap;
    }

    getGameListByMap() {
        var map = this.getGameListMapById();
        var list = Object.keys(map);
        var arr = this.sortSpe(list);
        return arr;
    }
    sortSpe(list) {
        var arr = [];
        var tpkind = PublicDefine.wKingID_TeenPatti + "";
        var index = list.indexOf(tpkind);
        if (index >= 0) {
            var pop = list.splice(index, 1);
            arr.push(...pop);
        }
        var indexrummy = list.indexOf(PublicDefine.wKingID_Rummy + "");
        if (indexrummy >= 0) {
            var pop = list.splice(indexrummy, 1);
            arr.push(...pop);
        }
        var indexcow = list.indexOf(PublicDefine.wKingID_TexasCowboy + "");
        if (indexcow >= 0) {
            var pop = list.splice(indexcow, 1);
            arr.push(...pop);
        }

        var indeshort = list.indexOf(PublicDefine.wKingID_TPShortcard + "");
        if (indeshort >= 0) {
            var pop = list.splice(indeshort, 1);
            arr.push(...pop);
        }

        var indexab = list.indexOf(PublicDefine.wKingID_AndarBahar + "");
        if (indexab >= 0) {
            var pop = list.splice(indexab, 1);
            arr.push(...pop);
        }

        var indextpwar = list.indexOf(PublicDefine.wKingID_TPWar + "");
        if (indextpwar >= 0) {
            var pop = list.splice(indextpwar, 1);
            arr.push(...pop);
        }



        var indexjk = list.indexOf(PublicDefine.wKingID_TPJoker + "");
        if (indexjk >= 0) {
            var pop = list.splice(indexjk, 1);
            arr.push(...pop);
        }

        // var indexsg = list.indexOf(PublicDefine.wKingID_LuxuryFruit + "");
        // if(indexsg>=0){
        //     var pop = list.splice(indexsg,1);
        //     arr.push(...pop);
        // }


        list.unshift(...arr);

        return list;
    }

    getMaskIDByKindID(kindID) {
        var gameNum = GlobalUserItem.listGameInfo.length;
        for (var i = 0; i < gameNum; i++) {
            var info: tagGameKindItem = GlobalUserItem.listGameInfo[i];
            if (kindID == info.dwKindID) {
                return info.wKindMask;
            }
        }
        return -1;
    }
    public getRoomListByKindID(dwKindID, isAddPractice = true) {
        var list = [];
        for (var i = 0; i < GlobalUserItem.listRoomInfo.length; i++) {
            if (GlobalUserItem.listRoomInfo[i].dwKindID == dwKindID) {
                if (!isAddPractice) {
                    if (GlobalUserItem.listRoomInfo[i].wServerType != PublicDefine.GAME_GENRE_EDUCATE) {
                        list.push(GlobalUserItem.listRoomInfo[i]);
                    }
                } else {
                    list.push(GlobalUserItem.listRoomInfo[i]);
                }
                //list.push(GlobalUserItem.listRoomInfo[i]);
            }
        }
        return list;
    }
    getcurRoomByLevel(kindID: number, level) {
        var list = HallDataMgr.getInstance().getRoomListByKindID(kindID);
        for (let i = 0; i < list.length; i++) {
            var info = list[i];
            if (info.wServerLevel == level) {
                return info;
            }
        }
        return null;
    }

    
    // public getItem(id): tagRechargeConfig {
    //     for (let i = 0; i < GlobalUserItem.shopConfList.length; i++) {
    //         var info = GlobalUserItem.shopConfList[i];
    //         if (info.cbCommodityID == id) {
    //             return info;
    //         }
    //     }
    //     return null;
    // }

    public static _Roominfolist = null;
    public static get Roominfolist() {
        if (!this._Roominfolist) {
            var titleObj = {};
            var info = Object.create(null);
            // TP
            info.wKindMask = PublicDefine.wKindMask_TeenPattiNew
            info.titleNum = 4;
            info.titleList = ["Boot", "Limit", "Online Players", "Join"];
            titleObj[PublicDefine.wKindMask_TeenPattiNew] = info;

            // Rummy
            var info_rm = Object.create(null);
            info_rm.wKindMask = PublicDefine.wKindMask_Rummy;
            info_rm.titleNum = 4;
            info_rm.titleList = ["Point Value", "Limit", "Online Players", "Join"];
            titleObj[PublicDefine.wKindMask_Rummy] = info_rm;

            // AndarBahar
            var info_ab = Object.create(null);
            info_ab.wKindMask = PublicDefine.wKindMask_AndarBahar;
            info_ab.titleNum = 4;
            info_ab.titleList = ["Boot", "Limit", "Online Players", "Join"];
            titleObj[PublicDefine.wKindMask_AndarBahar] = info_ab;
            this._Roominfolist = titleObj;

            var info_cb = Object.create(null);
            info_cb.wKindMask = PublicDefine.wKindMask_CallBreak;
            info_cb.titleNum = 3;
            info_cb.titleList = ["Registry Free", "Reward", "Join"];
            titleObj[PublicDefine.wKindMask_CallBreak] = info_cb;

           
            var info_tc = Object.create(null);
            info_tc.wKindMask = PublicDefine.wKindMask_TexasCowboy;
            info_tc.titleNum = 4;
            info_tc.titleList = ["Boot", "Limit", "Online Players", "Join"];
            titleObj[PublicDefine.wKindMask_TexasCowboy] = info_tc;
            this._Roominfolist = titleObj;
            var info_ab = Object.create(null);
            info_ab.wKindMask = PublicDefine.wKindMask_TPWar;
            info_ab.titleNum = 4;
            info_ab.titleList = ["Boot", "Limit", "Online Players", "Join"];
            titleObj[PublicDefine.wKindMask_TPWar] = info_ab;
            this._Roominfolist = titleObj;
        }
        return this._Roominfolist;
    }

    ///////////////////////////////////////////////static静态方法//////////////////////////////////////
    static getRListTitleName(kindId) {
        var kidnNumber = Number(kindId);
        let title = "nHaview/Lftytle/";
        switch (kidnNumber) {
            case PublicDefine.wKingID_TeenPatti:
                title += "grtyitle_tpw";
                break;
            case PublicDefine.wKingID_TPJoker:
                title += "grtyitle_tjk";
                break;
            case PublicDefine.wKingID_AndarBahar:
                title += "grtyitle_ab";
                break;
            case PublicDefine.wKingID_TPWar:
                title += "grtyitle_twar";
                break;
            case PublicDefine.wKingID_TexasCowboy:
                title += "grtyitle_tcb";
                break;
            case PublicDefine.wKingID_Rummy:
                title += "grtyitle_rum";
                break;

        }
        return title;
    }
}

export class HallShopItem {
    public id: number;
    public giveScore: number;
    public leaveTime;
    public price: number;
    public timeValue: number;
    public extraState: number = 0;//0不送 1倒计时或者永久 2倒计时结束
    public ShowType: number;
    public TriesLimit: number;
    public configtype;//充值类型 比如首充，普通充值等
    public PortraitID: number = 0;
    public CashBack: number = 0;
}

// 通过http获取的数据
export class HallHttpDataMgr {
    private static instance: HallHttpDataMgr = null;
    public static getInstance(): HallHttpDataMgr {
        if (null == this.instance) {
            this.instance = new HallHttpDataMgr();
        }
        return this.instance;
    }

    public hallMainInfo: any = null;             // 大厅的主要信息
    public weekDayCollectInfo: any = null;       // 周卡每日领取的信息
    public systemNoticeData: any = null;         // 公告和邮件信息
    public inviteInfo: any = null;               // 邀请信息
    // public userInfo: any  = null;                // 玩家信息
    public withdrawInfo: any = null;             // 提现信息（ "/pay/bill" 接口获取）
    public bonusDataInfo: any = null;            // 储蓄罐信息
    public turntableInfo: any = null;            // 转盘信息 
    public withDrawNameList: any = null;            // 转盘信息 

    public shopConfList = [];
    
    // vip info
    public hallvipInfo = null;
    //提现引导 info
    public withdrawalGuidanceInfo = null
}
