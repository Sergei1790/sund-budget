import {redirect} from 'next/navigation';
import {format} from 'date-fns';
import formatCurrency from '@/lib/format';
import {aggregateByMonth, groupByCategory} from '@/lib/aggregate';
import {getHousehold} from '@/lib/household';
export default async function History() {
    const household = await getHousehold();
    if (!household) redirect('/');
    const spendings = household.spendings;

    const months = aggregateByMonth(spendings);

    const grandTotal = spendings.reduce((acc, s) => acc + s.amount.toNumber(), 0);

    return (
        <main className="pt-4 sm:p-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold">History</h1>
                <div className="text-right">
                    <span className="text-sm text-muted-foreground block">Total spent</span>
                    <span className="text-2xl font-mono font-bold">{formatCurrency(grandTotal)}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                {months.map(({month, items, total}) => (
                    <section key={month} className="min-w-0 rounded-lg border border-border p-4 space-y-2">
                        <div className="flex items-center justify-between border-b border-border pb-1">
                            <h2 className="text-lg font-semibold">{format(new Date(month + '-01'), 'MMMM yyyy')}</h2>
                            <span className="rounded-md bg-primary px-2 py-0.5 font-mono text-lg font-bold text-primary-foreground">{formatCurrency(total)}</span>
                        </div>
                        <div className="divide-y divide-border">
                        {groupByCategory(items).map((group) => (
                            <details key={group.name} className="group py-2">
                                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                                    <span className="flex items-center gap-2 min-w-0">
                                        <span className="text-muted-foreground transition-transform group-open:rotate-90">▸</span>
                                        <span className="truncate font-medium">{group.name}</span>
                                        <span className="text-xs text-muted-foreground">({group.items.length})</span>
                                    </span>
                                    <span className="font-mono font-semibold">{formatCurrency(group.total)}</span>
                                </summary>
                                <ul className="mt-2 ml-5 divide-y divide-border">
                                    {group.items.map((s) => (
                                        <li key={s.id} className="flex items-center justify-between py-2 gap-3">
                                            <span className="min-w-0 flex-1 truncate text-sm">
                                                {s.description || <span className="text-muted-foreground">No description</span>}
                                            </span>
                                            <div className="flex shrink-0 flex-col items-end">
                                                <span className="font-mono text-sm">{formatCurrency(s.amount.toNumber())}</span>
                                                <span className="text-xs text-muted-foreground">{new Date(s.date).toLocaleDateString()}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        ))}
                        </div>
                    </section>
                ))}
            </div>
        </main>
    );
}
