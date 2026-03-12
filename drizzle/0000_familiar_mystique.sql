-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE "_sqlx_migrations" (
	"version" bigint PRIMARY KEY NOT NULL,
	"description" text NOT NULL,
	"installed_on" timestamp with time zone DEFAULT now() NOT NULL,
	"success" boolean NOT NULL,
	"checksum" "bytea" NOT NULL,
	"execution_time" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "maps" (
	"id" integer PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"tier_soldier" smallint NOT NULL,
	"tier_demoman" smallint NOT NULL,
	"rating_soldier" smallint NOT NULL,
	"rating_demoman" smallint NOT NULL,
	"zone_counts" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"authors" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"video_soldier" text,
	"video_demoman" text,
	"fetched_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "records" (
	"id" integer PRIMARY KEY NOT NULL,
	"map_id" integer NOT NULL,
	"user_id" integer NOT NULL,
	"class" smallint NOT NULL,
	"duration" double precision NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"fetched_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "records_user_id_map_id_class_key" UNIQUE("map_id","user_id","class")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" integer PRIMARY KEY NOT NULL,
	"steamid" text NOT NULL,
	"name" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "records" ADD CONSTRAINT "records_map_id_fkey" FOREIGN KEY ("map_id") REFERENCES "public"."maps"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "records" ADD CONSTRAINT "records_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_maps_tier_demoman" ON "maps" USING btree ("tier_demoman" int2_ops);--> statement-breakpoint
CREATE INDEX "idx_maps_tier_soldier" ON "maps" USING btree ("tier_soldier" int2_ops);--> statement-breakpoint
CREATE INDEX "idx_results_user_class" ON "records" USING btree ("user_id" int4_ops,"class" int2_ops);
*/