
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
export class CommonConst
{
    //窗口名对应所用预制体路径
    public static RULE_WINDOW:string = "Client/GameCommon/RuleWindow";//规则
    public static CHAT_WINDOW:string = "cdktc/ChLzt";//聊天
    public static EXIT_WINDOW:string = "GameCommon/SystemWindow";//退出
    public static HEADTIP_WINDOW:string = "Client/GameCommon/HeadTip/HeadTipWindow";//玩家信息
    public static HEADTIP_WITH_PROP_WINDOW:string = "Client/GameCommon/HeadTip/HeadTipWithPropWindow";//玩家信息1
    public static BANK_WINDOW:string = "Client/GameCommon/BankWindow";//银行

    //事件
    public static INTERACT: string = "INTERACT";//互动

    public static EMOJI_AIN_NAME = [
        "daxiao_biaoqingdonghua",
        "hanyan_biaoqingdonghua",
        "fanzao_biaoqingdonghua",
        "dahaqian_biaoqingdonghua",
        "shaogaoxiang_biaoqingdonghua",
        "liukoushui_biaoqingdonghua",
        "yaobaiqi_biaoqingdonghua",
        "damuzhi_biaoqingdonghua",
        "fanu_biaoqingdonghua",
        "jiong_biaoqingdonghua",
        "shihua_biaoqingdonghua",
        "yun_biaoqingdonghua"
    ]

    public static GIFT_ANI_NAME = [
        "gift001eggAnimation",
        "gift002mouthAnimation",
        "gift003tomatoAnimation",
        "gift004suppermanAnimation",
        "gift005donkeyAnimation",
        "gift006danceNewAnimation",
        "gift007smokeNewAnimation",
        "gift008handNewAnimation",
        "gift009bombNewAnimation",
        "gift010roseNewAnimation",
        "gift011glassNewAnimation",
        "gift012cocoNewAnimation",
        "gift013drinkNewAnimation",
        "gift014teaNewAnimation",
        "tuoxie_mofabiaoqing"
    ]

    public static HE_GUAN_TIP_WARDS = [
        "Thanks but this won't get you better cards",
        "Now I can buy myself something nice",
        "Thanks, but I'm not helping you cheat",
        // + nickName
        "I wish you don't lose ",
        "Thanks for the tip ",
        "Thanks ",
        "Thank you "
    ]
}

export enum INTERACT_TYPE{
    INTERACT_EMOJI = 1,
    INTERACT_QUICKWORD = 2,
    INTERACT_FLYANI = 3,
}

export enum CONTRY_TAG {
    BRAZIL = 1,
    INDIA = 2,
    INDONESIA=3,
}

export enum BAO_NET_G_TYPE {
    HORIZONTAL = 1,
    VERTICAL = 2,
}