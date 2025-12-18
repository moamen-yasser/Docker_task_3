# خوارزمية Greedy لحل مثال المبلغ 87 والعملات [50, 20, 10, 5, 2, 1]

amount = 87
coins = [50, 20, 10, 5, 2, 1]

remaining = amount
result = []

print("===== حل مثال المبلغ 87 =====")
print("المبلغ المطلوب:", amount)
print("العملات المتاحة:", coins)
print("----------------------------")
print("الخطوات:")

for coin in coins:
    while remaining >= coin:
        old_amount = remaining
        remaining -= coin
        result.append(coin)
        print(f"{old_amount} - {coin} = {remaining}")

    if remaining == 0:
        break

print("----------------------------")
print("✔ العملات المستخدمة:", result)
print("✔ عدد العملات:", len(result))