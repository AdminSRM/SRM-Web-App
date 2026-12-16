import { BoxedInput } from "@/components/order/boxed";
import { Field, FieldLabel } from "@/components/ui/field";
import { type BulkDetails, commissionEntered } from "@/lib/api";

/**
 * The commission page of the order steps (16 Dec 2026 Sales & Audit meeting:
 * "the commission should be one page… details for commission. Simple. Three
 * lines. Bank, account number, and account name").
 *
 * Its own step, so nobody passes it without seeing it, and nothing to tick:
 * filled in = a commission applies; left blank = none. The three lines are
 * all or nothing — a half-typed account cannot be paid into.
 */
export default function CommissionStep({
	bulk,
	onChange,
}: {
	bulk: BulkDetails;
	onChange: (bulk: BulkDetails) => void;
}) {
	const set = (patch: Partial<BulkDetails>) => {
		const next = { ...bulk, ...patch };
		onChange({ ...next, hasCommission: commissionEntered(next) });
	};
	const digits = bulk.accountNumber.replace(/\s+/g, "");
	const numberWrong = digits !== "" && !/^\d{10}$/.test(digits);
	const label =
		"text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase";

	return (
		<div className="grid max-w-md gap-4">
			<Field>
				<FieldLabel htmlFor="commission-bank" className={label}>
					Bank
				</FieldLabel>
				<BoxedInput
					id="commission-bank"
					value={bulk.bankName}
					onChange={(e) => set({ bankName: e.target.value })}
					placeholder="e.g. First Bank"
					autoComplete="off"
					required={bulk.hasCommission}
					aria-required={bulk.hasCommission}
				/>
			</Field>
			<Field>
				<FieldLabel htmlFor="commission-account-number" className={label}>
					Account number
				</FieldLabel>
				<BoxedInput
					id="commission-account-number"
					inputMode="numeric"
					value={bulk.accountNumber}
					onChange={(e) =>
						set({
							accountNumber: e.target.value
								.replace(/[^\d\s]/g, "")
								.slice(0, 13),
						})
					}
					placeholder="10 digits"
					autoComplete="off"
					required={bulk.hasCommission}
					aria-required={bulk.hasCommission}
					aria-invalid={numberWrong || undefined}
				/>
				{numberWrong && (
					<p className="mt-1 text-xs text-destructive">
						An account number is 10 digits.
					</p>
				)}
			</Field>
			<Field>
				<FieldLabel htmlFor="commission-account-name" className={label}>
					Account name
				</FieldLabel>
				<BoxedInput
					id="commission-account-name"
					value={bulk.accountName}
					onChange={(e) => set({ accountName: e.target.value })}
					placeholder="Name on the account"
					autoComplete="off"
					required={bulk.hasCommission}
					aria-required={bulk.hasCommission}
				/>
			</Field>
			<p className="text-xs leading-snug text-muted-foreground">
				No commission on this order? Leave the three lines blank and continue.
			</p>
		</div>
	);
}
