import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_hero_background" ADD VALUE 'lightfall';
  ALTER TYPE "public"."enum__pages_v_version_hero_background" ADD VALUE 'lightfall';
  ALTER TABLE "admins" ADD COLUMN "reset_password_requested_at" timestamp(3) with time zone;
  ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "users" ADD COLUMN "reset_password_requested_at" timestamp(3) with time zone;
  CREATE INDEX "pages_blocks_page_content_1_locales_parent_id_idx" ON "pages_blocks_page_content_1_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_content_2_items_locales_parent_id_idx" ON "pages_blocks_page_content_2_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_content_2_locales_parent_id_idx" ON "pages_blocks_page_content_2_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_content_3_audience_locales_parent_id_idx" ON "pages_blocks_page_content_3_audience_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_content_3_locales_parent_id_idx" ON "pages_blocks_page_content_3_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_block_locales_parent_id_idx" ON "pages_blocks_form_block_locales" USING btree ("_parent_id");
  CREATE INDEX "example_block_locales_parent_id_idx" ON "example_block_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_content_1_locales_parent_id_idx" ON "_pages_v_blocks_page_content_1_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_content_2_items_locales_parent_id_idx" ON "_pages_v_blocks_page_content_2_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_content_2_locales_parent_id_idx" ON "_pages_v_blocks_page_content_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_content_3_audience_locales_parent_i_idx" ON "_pages_v_blocks_page_content_3_audience_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_content_3_locales_parent_id_idx" ON "_pages_v_blocks_page_content_3_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_block_locales_parent_id_idx" ON "_pages_v_blocks_form_block_locales" USING btree ("_parent_id");
  CREATE INDEX "_example_block_v_locales_parent_id_idx" ON "_example_block_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "email_templates_locales_parent_id_idx" ON "email_templates_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_locales_parent_id_idx" ON "forms_blocks_checkbox_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_country_locales_parent_id_idx" ON "forms_blocks_country_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_locales_parent_id_idx" ON "forms_blocks_email_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_locales_parent_id_idx" ON "forms_blocks_message_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_locales_parent_id_idx" ON "forms_blocks_number_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_options_locales_parent_id_idx" ON "forms_blocks_select_options_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_locales_parent_id_idx" ON "forms_blocks_select_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_state_locales_parent_id_idx" ON "forms_blocks_state_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_locales_parent_id_idx" ON "forms_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_locales_parent_id_idx" ON "forms_blocks_textarea_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_emails_locales_parent_id_idx" ON "forms_emails_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_locales_parent_id_idx" ON "forms_locales" USING btree ("_parent_id");
  CREATE INDEX "search_locales_parent_id_idx" ON "search_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_settings_links_locales_parent_id_idx" ON "footer_settings_links_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_settings_locales_parent_id_idx" ON "footer_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "cookie_settings_locales_parent_id_idx" ON "cookie_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ALTER COLUMN "hero_background" SET DATA TYPE text;
  ALTER TABLE "pages" ALTER COLUMN "hero_background" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum_pages_hero_background";
  CREATE TYPE "public"."enum_pages_hero_background" AS ENUM('none', 'light-gray', 'dark', 'gradient');
  ALTER TABLE "pages" ALTER COLUMN "hero_background" SET DEFAULT 'none'::"public"."enum_pages_hero_background";
  ALTER TABLE "pages" ALTER COLUMN "hero_background" SET DATA TYPE "public"."enum_pages_hero_background" USING "hero_background"::"public"."enum_pages_hero_background";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_background" SET DATA TYPE text;
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_background" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum__pages_v_version_hero_background";
  CREATE TYPE "public"."enum__pages_v_version_hero_background" AS ENUM('none', 'light-gray', 'dark', 'gradient');
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_background" SET DEFAULT 'none'::"public"."enum__pages_v_version_hero_background";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_background" SET DATA TYPE "public"."enum__pages_v_version_hero_background" USING "version_hero_background"::"public"."enum__pages_v_version_hero_background";
  DROP INDEX "pages_blocks_page_content_1_locales_parent_id_idx";
  DROP INDEX "pages_blocks_page_content_2_items_locales_parent_id_idx";
  DROP INDEX "pages_blocks_page_content_2_locales_parent_id_idx";
  DROP INDEX "pages_blocks_page_content_3_audience_locales_parent_id_idx";
  DROP INDEX "pages_blocks_page_content_3_locales_parent_id_idx";
  DROP INDEX "pages_blocks_form_block_locales_parent_id_idx";
  DROP INDEX "example_block_locales_parent_id_idx";
  DROP INDEX "pages_locales_parent_id_idx";
  DROP INDEX "_pages_v_blocks_page_content_1_locales_parent_id_idx";
  DROP INDEX "_pages_v_blocks_page_content_2_items_locales_parent_id_idx";
  DROP INDEX "_pages_v_blocks_page_content_2_locales_parent_id_idx";
  DROP INDEX "_pages_v_blocks_page_content_3_audience_locales_parent_i_idx";
  DROP INDEX "_pages_v_blocks_page_content_3_locales_parent_id_idx";
  DROP INDEX "_pages_v_blocks_form_block_locales_parent_id_idx";
  DROP INDEX "_example_block_v_locales_parent_id_idx";
  DROP INDEX "_pages_v_locales_parent_id_idx";
  DROP INDEX "email_templates_locales_parent_id_idx";
  DROP INDEX "forms_blocks_checkbox_locales_parent_id_idx";
  DROP INDEX "forms_blocks_country_locales_parent_id_idx";
  DROP INDEX "forms_blocks_email_locales_parent_id_idx";
  DROP INDEX "forms_blocks_message_locales_parent_id_idx";
  DROP INDEX "forms_blocks_number_locales_parent_id_idx";
  DROP INDEX "forms_blocks_select_options_locales_parent_id_idx";
  DROP INDEX "forms_blocks_select_locales_parent_id_idx";
  DROP INDEX "forms_blocks_state_locales_parent_id_idx";
  DROP INDEX "forms_blocks_text_locales_parent_id_idx";
  DROP INDEX "forms_blocks_textarea_locales_parent_id_idx";
  DROP INDEX "forms_emails_locales_parent_id_idx";
  DROP INDEX "forms_locales_parent_id_idx";
  DROP INDEX "search_locales_parent_id_idx";
  DROP INDEX "footer_settings_links_locales_parent_id_idx";
  DROP INDEX "footer_settings_locales_parent_id_idx";
  DROP INDEX "cookie_settings_locales_parent_id_idx";
  DROP INDEX "site_settings_locales_parent_id_idx";
  ALTER TABLE "admins" DROP COLUMN "reset_password_requested_at";
  ALTER TABLE "media" DROP COLUMN "_objectkey";
  ALTER TABLE "users" DROP COLUMN "reset_password_requested_at";`)
}
