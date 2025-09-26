{
  "id": "tc_001",
  "title": "Add two numbers - quick submit",
  "description": "Open game page, enter '12' and '34' into number slots, click submit, assert displayed result==46",
  "steps": [
    {"action":"goto","value":"https://play.ezygamers.com/"},
    {"action":"click","selector":"#start-btn"},
    {"action":"type","selector":"input[name='num1']","value":"12"},
    {"action":"type","selector":"input[name='num2']","value":"34"},
    {"action":"click","selector":"#submit"},
    {"action":"assert_text","selector":"#result","value":"46"}
  ],
  "meta": {"priority":"medium", "risk":"logic"}
}
